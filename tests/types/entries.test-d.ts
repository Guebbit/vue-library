/**
 * The types of the entries. Compiled by `npm run type-check`, never run.
 */
import type { ComponentResolver } from 'unplugin-vue-components';
import { createApp } from 'vue';
import { VueUiPlugin } from '@guebbit/vue-ui/plugin';
import { VueUiResolver } from '@guebbit/vue-ui/resolver';

// Our own return type is what the tool takes, though it never names the tool.
VueUiResolver() satisfies ComponentResolver;
VueUiResolver({ css: false }) satisfies ComponentResolver;
VueUiResolver({ css: undefined });

// @ts-expect-error -- the option is a yes or no, no path
VueUiResolver({ css: 'button.css' });

// @ts-expect-error -- no such option
VueUiResolver({ roles: true });

createApp({}).use(VueUiPlugin);

// @ts-expect-error -- the plugin takes no options
createApp({}).use(VueUiPlugin, { prefix: 'X' });
