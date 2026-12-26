import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
    plugins: [vue()],
    // #region minify
    build: { cssMinify: false }
    // #endregion minify
});
