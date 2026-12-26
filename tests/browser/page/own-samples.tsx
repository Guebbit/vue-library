/**
 * @module
 * The app of `docs/guide/your-own.md`, as the guide shows its files.
 */
import { type Component, createApp } from 'vue';

/** By its address, not by an import: its types belong to the app's own project. */
const [load] = Object.values(
    import.meta.glob<{ default: Component }>('/tests/package/apps/own/src/app.vue')
);

export const showApp = async (): Promise<void> => {
    const { default: app } = await load();
    createApp(app).mount('[data-testid="fixture-root"]');
};
