/**
 * Builds the page the browser tests draw in, and serves it until it is stopped.
 * `tests/support/browser/servers.ts` runs it.
 */
import { build, preview } from 'vite';

const settings = { configFile: 'tests/browser/vite.config.ts', mode: 'development' };

await build({ ...settings, logLevel: 'warn' });
await preview(settings);
