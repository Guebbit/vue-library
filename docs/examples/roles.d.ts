/**
 * The colour roles the examples add to the shipped five, as an app adds its own.
 * Values: `docs/theme/roles.css`.
 */
// #region names
// Keep the import line: without it the block below replaces our types.
import type {} from '@guebbit/vue-ui';

declare module '@guebbit/vue-ui' {
    interface ColorMap {
        brand: true;
        facebook: true;
        youtube: true;
        twitch: true;
        instagram: true;
        tiktok: true;
    }
}
// #endregion names
