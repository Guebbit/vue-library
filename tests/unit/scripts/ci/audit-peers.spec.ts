/**
 * `scripts/ci/audit-peers.ts`, run as the weekly workflow runs it, against a registry in this file:
 * a known fault in a peer is red, and so is an audit that looked at nothing.
 */
// @vitest-environment node
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import path from 'node:path';
import { describe, expect, it, onTestFinished } from 'vitest';
import { ROOT } from '../../../../scripts/docs/repo-references';
import { scratchFolder } from '../../../support/unit/made-up-css-ui';

/** Both peers at one version each; vue has the given faults. */
const startRegistry = async (faults: object[]): Promise<{ address: string; asked: string[] }> => {
    const asked: string[] = [];
    const versions: Record<string, string> = { vue: '3.9.0', 'vue-router': '5.9.0' };
    const server = createServer((request, response) => {
        const name = request.url!.slice(1);
        asked.push(name);
        response.setHeader('content-type', 'application/json');
        if (request.method === 'POST') {
            response.end(JSON.stringify(faults.length > 0 ? { vue: faults } : {}));
            return;
        }
        const version = versions[name];
        if (!version) response.statusCode = 404;
        response.end(
            JSON.stringify({
                name,
                'dist-tags': { latest: version },
                versions: {
                    [version]: {
                        name,
                        version,
                        dist: { tarball: `http://127.0.0.1/${name}.tgz`, integrity: 'sha512-AA==' }
                    }
                }
            })
        );
    });
    await new Promise<void>((resolve) => {
        server.listen(0, '127.0.0.1', () => resolve());
    });
    onTestFinished(() => {
        server.close();
    });
    return { address: `http://127.0.0.1:${(server.address() as AddressInfo).port}/`, asked };
};

/** Runs the script; its npm knows only the registry of this file. */
const run = (address: string): Promise<{ status: number | null; output: string }> =>
    new Promise((resolve) => {
        const child = spawn(
            path.join(ROOT, 'node_modules/.bin/tsx'),
            [path.join(ROOT, 'scripts/ci/audit-peers.ts')],
            {
                env: {
                    ...process.env,
                    npm_config_registry: address,
                    npm_config_cache: scratchFolder({}),
                    npm_config_fetch_retries: '0'
                }
            }
        );
        let output = '';
        for (const stream of [child.stdout, child.stderr])
            stream.on('data', (part: Buffer) => {
                output += part.toString();
            });
        child.on('close', (status) => resolve({ status, output }));
    });

describe('audit:peers', () => {
    it('asks the registry about the peers, and is green without a fault', async () => {
        const { address, asked } = await startRegistry([]);
        const { status, output } = await run(address);

        expect(output).toContain('Auditing 2 packages: vue, vue-router.');
        expect(output).toContain('Left out, a file: @guebbit/css-ui.');
        expect(asked).toContain('-/npm/v1/security/advisories/bulk');
        expect(asked.join(' ')).not.toContain('css-ui');
        expect(status).toBe(0);
    }, 30_000);

    it('is red when a peer has a known fault', async () => {
        const { address } = await startRegistry([
            {
                id: 1,
                url: 'https://example.com/1',
                title: 'A made-up fault',
                severity: 'critical',
                vulnerable_versions: '<4'
            }
        ]);
        const { status, output } = await run(address);

        expect(output).toContain('A made-up fault');
        expect(status).toBe(1);
    }, 30_000);

    it('is red when it cannot reach the registry', async () => {
        const { status } = await run('http://127.0.0.1:1/');

        expect(status).toBe(1);
    }, 30_000);
});
