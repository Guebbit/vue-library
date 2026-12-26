/** The fixture in plain Node: no DOM, as on a server. */
// @vitest-environment node
import { createSSRApp, type VNode } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { describe, expect, it } from 'vitest';
import { UiFixture } from '../../../../src/internal/fixture/UiFixture';
import { classProp } from '../../../../src/internal/index';

/** The html a server sends for one node, without the comments Vue marks its slots with. */
const serverHtml = async (render: () => VNode): Promise<string> => {
    const html = await renderToString(createSSRApp({ render }));
    return html.replaceAll(/<!--.*?-->/g, '');
};

describe('server html', () => {
    it("holds css-ui's classes", async () => {
        const html = await serverHtml(() => (
            <UiFixture variant="tonal" color="primary">
                Save
            </UiFixture>
        ));

        expect(html).toBe(
            '<button type="button" class="button button-tonal use-primary">Save</button>'
        );
    });

    it('holds a style only with `vars`', async () => {
        const html = await serverHtml(() => (
            <UiFixture vars={{ padding: '12px', 'scale-x': 3, duration: undefined }} />
        ));

        expect(html).toBe(
            '<button type="button" class="button" style="--button-padding:12px;--button-scale-x:3;"></button>'
        );
    });

    it('has no empty attribute without `vars`, on a link too', async () => {
        expect(await serverHtml(() => <UiFixture vars={{}} />)).toBe(
            '<button type="button" class="button"></button>'
        );
        expect(await serverHtml(() => <UiFixture href="/x" loading />)).toBe(
            '<a role="link" aria-disabled="true" aria-busy="true" class="button"></a>'
        );
    });

    it('has no empty class where `classProp` has nothing left', async () => {
        expect(await serverHtml(() => <li {...classProp(undefined)} />)).toBe('<li></li>');
    });
});
