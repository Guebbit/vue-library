import type { ExampleException } from '../types';

/**
 * The page css-ui's example lacks.
 *
 * @param example - the file name, without the folder
 * @param region - the region
 * @param indent - the spaces before `</ul>` in css-ui's file
 */
const missingPage = (example: string, region: string, indent = '    '): ExampleException => ({
    example: `progression-book-side-${example}`,
    region,
    check: 'markup',
    from: `<li></li>\n${indent}</ul>`,
    to: `<li></li>\n${indent}    <li></li>\n${indent}</ul>`,
    count: 1,
    reason: 'css-ui styles 19 pages, its example draws 18',
    endsWhen: 'the example has 19 <li>',
    accepted: { by: 'architect', on: '2026-12-25' }
});

export default [
    missingPage('default', 'default'),
    missingPage('default', 'hover'),
    missingPage('primary', 'default'),
    missingPage('primary', 'hover'),
    missingPage('label-default', 'label', '        '),
    missingPage('sizes-default', 'small'),
    missingPage('sizes-default', 'large')
] satisfies ExampleException[];
