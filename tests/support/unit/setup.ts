/**
 * Vitest setup: fails a test on a `[Vue warn]` it did not declare, and unmounts what it mounted.
 *
 * Imports nothing from `src`: a setup file is evaluated before the spec, so whatever it imports is
 * bound before a spec's hoisted `vi.mock(...)` can register.
 */
import { enableAutoUnmount } from '@vue/test-utils';
import { afterEach, beforeEach } from 'vitest';
import { warnings } from './expect-warning.ts';

/**
 * Watches every test for a `[Vue warn]` and fails the ones that cause one they did not declare
 * with `expectWarning`. `afterEach` hooks run last-registered-first, so a spec's own cleanup
 * (an unmount that warns) is still inside the window.
 */
beforeEach(() => {
    warnings.start();
});

afterEach(() => {
    warnings.finish();
});

/**
 * Unmounts every wrapper a test mounted, once the test is over: a component left mounted keeps its
 * timers and listeners alive into the next test. Registered last, so it runs before the warning
 * check above. VTU throws on a second call, so no spec calls it again.
 * https://test-utils.vuejs.org/api/#enableautounmount
 */
enableAutoUnmount(afterEach);
