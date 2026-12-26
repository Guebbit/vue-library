/** For tools that read TypeScript alone, such as ESLint: `vue-tsc` reads the real files. */
declare module '*.vue' {
    import type { Component } from 'vue';
    const component: Component;
    export default component;
}
