/**
 * @module
 * Renders one region of an example in plain Node, as a server does.
 */
import { examples } from 'virtual:vue-ui-examples';
import { createSSRApp } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { createExampleApp } from './app';

/**
 * The html of one drawing.
 *
 * @param title - its name: `button/button-tonal-default#icon`
 */
export const renderExample = async (title: string): Promise<string> => {
    const { default: component } = await examples[title].load();
    return renderToString(await createExampleApp(component, {}, createSSRApp));
};
