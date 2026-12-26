// Keep this line: without it the block below replaces our types.
import type {} from '@guebbit/vue-ui';

declare module '@guebbit/vue-ui' {
    interface ColorMap {
        brand: true;
    }
}
