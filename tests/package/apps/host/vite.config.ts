import vue from '@vitejs/plugin-vue';
import Components from 'unplugin-vue-components/vite';
import { defineConfig } from 'vite';
import { VueUiResolver } from '@guebbit/vue-ui/resolver';

export default defineConfig({
    plugins: [
        vue(),
        Components({
            // The types of what your templates use. Commit this file.
            dts: 'src/generated/components.d.ts',
            resolvers: [VueUiResolver()]
        })
    ]
});
