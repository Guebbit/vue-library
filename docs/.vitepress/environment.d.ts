/// <reference types="vite/client" />

/** VitePress ships this file without types. Only what `theme/outline/own-headings.ts` asks of it. */
declare module 'vitepress/dist/client/theme-default/composables/outline.js' {
    /** A heading of the page, with those under it. */
    interface Heading {
        element: HTMLHeadingElement;
        title: string;
        link: string;
        level: number;
        children?: Heading[];
    }
    type Levels = number | [number, number] | 'deep' | false | undefined;
    export const getHeaders: (levels: Levels) => Heading[];
    export const resolveHeaders: (headings: Heading[], levels: Levels) => Heading[];
    export const resolveTitle: (theme: object) => string;
    export const useActiveAnchor: (container: object, marker: object) => void;
}
