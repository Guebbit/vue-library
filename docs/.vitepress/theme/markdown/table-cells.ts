/**
 * @module
 * Roles and column names on every table. On a phone `site.css` draws a row as a block, and a browser
 * no longer tells a screen reader that such a thing is a table: the roles do.
 */
import type { MarkdownOptions } from 'vitepress';

/** VitePress's Markdown renderer. */
type MarkdownRenderer = Parameters<NonNullable<MarkdownOptions['config']>>[0];

/** The role of each element of a table. */
const ROLES: Partial<Record<string, string>> = {
    table_open: 'table',
    thead_open: 'rowgroup',
    tbody_open: 'rowgroup',
    tr_open: 'row',
    th_open: 'columnheader',
    td_open: 'cell'
};

/**
 * Adds the step to a renderer.
 *
 * @param md - the renderer
 */
export const labelCells = (md: MarkdownRenderer): void => {
    // VitePress prints a tag of its own here and drops every attribute; `tabindex` is what it adds.
    md.renderer.rules.table_open = (tokens, index, options, _, self) => {
        tokens[index].attrSet('tabindex', '0');
        return self.renderToken(tokens, index, options);
    };
    md.core.ruler.push('vue-ui-table-cells', ({ tokens }) => {
        let names: string[] = [];
        let column = 0;
        for (const [index, token] of tokens.entries()) {
            const role = ROLES[token.type];
            if (!role) continue;
            token.attrSet('role', role);
            if (token.type === 'table_open') names = [];
            if (token.type === 'tr_open') column = 0;
            if (token.type === 'th_open') names.push(tokens[index + 1].content);
            if (token.type !== 'td_open') continue;
            token.attrSet('data-label', names[column]);
            column += 1;
        }
    });
};
