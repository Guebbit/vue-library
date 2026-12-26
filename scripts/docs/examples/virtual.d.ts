/** What the region loader (`plugin.ts`) answers beside the region files. */
declare module 'virtual:vue-ui-examples' {
    import type { Component } from 'vue';

    /**
     * Every example. Key: `button/button-tonal-default#icon`, and without `#…` for a whole file.
     * `style` is the css of the file's `<style>`.
     */
    export const examples: Record<
        string,
        { style: string; load(): Promise<{ default: Component }> }
    >;
}
