import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [vue()],
    build: {
        // Vite 8's minifier refuses three selectors of css-ui, `:dir(rtl)` after a pseudo-element:
        // `.dropdown .dropdown-item[…]::after`, `.dropdown-signs .dropdown-item[…]::after` and
        // `.dropdown-signs …:has(> .dropdown-danger)::before`. "css-ui.css minifies with Vite 8" in
        // `entries.spec.ts` turns red when css-ui is right: then this line goes, and that test too.
        cssMinify: false
    }
});
