/**
 * @module
 * Vite in the test itself, beside the page's own server: it renders a samples module in Node, as an
 * app's server does. No port, and a cache folder of its own: two workers that start at once on one
 * folder take it away from each other.
 */
import { mkdtemp, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createServer } from 'vite';

/** Gives a module by its address, `/tests/browser/page/reset-samples.tsx`. */
export interface SamplesServer {
    ssrLoadModule: (address: string) => Promise<unknown>;
    close: () => Promise<void>;
}

/** Starts one. Whoever starts it closes it. */
export const startSamplesServer = async (): Promise<SamplesServer> => {
    const cacheFolder = await mkdtemp(path.join(os.tmpdir(), 'vue-ui-samples-'));
    const server = await createServer({
        configFile: 'tests/browser/vite.config.ts',
        server: { middlewareMode: true, ws: false },
        appType: 'custom',
        cacheDir: cacheFolder,
        optimizeDeps: { include: [], noDiscovery: true }
    });
    return {
        ssrLoadModule: (address) => server.ssrLoadModule(address),
        close: async () => {
            await server.close();
            await rm(cacheFolder, { recursive: true, force: true });
        }
    };
};
