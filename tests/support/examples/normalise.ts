/**
 * @module
 * Compares the markup of two html texts, css-ui's and ours, leaving out what only the writing
 * differs in. The comparison answers with two texts, so a test runner can show a diff.
 */
import { type DefaultTreeAdapterTypes, parseFragment } from 'parse5';
import postcss from 'postcss';

/** An `adds` exception as the comparison reads it: ours has these attributes, css-ui's does not. */
export interface AddsRule {
    tag: string;
    attributes: readonly string[];
}

/** One added attribute taken off ours. */
export interface AddedAttribute {
    rule: AddsRule;
    attribute: string;
    /** The value found there: nothing compares it. */
    value: string;
    /** The element, by its place: `ul > li:2 > time`. */
    place: string;
}

/** Two html texts, ready to be compared as text. */
export interface MarkupComparison {
    reference: string;
    current: string;
    added: AddedAttribute[];
    /** Attributes an `adds` names that css-ui has with another value, in words. */
    conflicts: string[];
}

/**
 * White space between two neighbours: `none`, `space`, or `break` when it holds a line break, which
 * only the way the source is written puts there.
 */
type Gap = 'none' | 'space' | 'break';

interface MarkupElement {
    tag: string;
    attributes: Map<string, string>;
    children: (MarkupElement | string)[];
    /** One before each child, and one after the last. */
    gaps: Gap[];
}

/** The attributes that name an id, or several with spaces between them. */
const REFERENCES = new Set([
    'for',
    'aria-labelledby',
    'aria-describedby',
    'aria-errormessage',
    'aria-controls',
    'aria-owns',
    'aria-details',
    'popovertarget',
    'commandfor',
    'list',
    'form'
]);

/** `url(#gradient)` in any attribute. */
const URL_REFERENCE = /url\((["']?)#([^)"']+)\1\)/g;

/**
 * The start of a tag of the select family. The html parser drops every element inside them, so
 * they are read under names it does not know.
 */
const SELECT_TAG = /<(\/?)(select|option|optgroup)(?=[\s/>])/gi;

/** What the neutral names start with. */
const NEUTRAL = 'x-';

/** White space as html collapses it: a no-break space is a letter. */
const SPACES = /[ \t\r\n\f]+/g;

/** The white space at the end of a text. */
const TRAILING = /(?<![ \t\r\n\f])[ \t\r\n\f]*$/;

/** Elements that start and end a line of their own: the browser draws no white space at their edges. */
const BLOCKS = new Set([
    'p',
    'div',
    'li',
    'h1',
    'h2',
    'h3',
    'h4',
    'h5',
    'h6',
    'summary',
    'blockquote',
    'figcaption',
    'dt',
    'dd',
    'td',
    'th',
    'section',
    'article',
    'header',
    'footer'
]);

/** What a run of white space counts as. In ours a line break is only a space: css-ui decides. */
const gapOf = (space: string, isReference: boolean): Gap => {
    if (space === '') return 'none';
    return isReference && space.includes('\n') ? 'break' : 'space';
};

/** The wider of two gaps that met because a comment or nothing stood between them. */
const joinGaps = (first: Gap, second: Gap): Gap => {
    if (first === 'break' || second === 'break') return 'break';
    return first === 'space' || second === 'space' ? 'space' : 'none';
};

/** Class names in one order. */
const sortWords = (value: string): string =>
    value.split(SPACES).filter(Boolean).toSorted().join(' ');

/** Declarations in one order and one spelling, without the last `;`. */
const sortDeclarations = (value: string): string =>
    postcss
        .parse(value)
        .nodes.map((node) =>
            node.type === 'decl'
                ? `${node.prop}: ${node.value.replaceAll(SPACES, ' ')}${node.important ? ' !important' : ''}`
                : node.toString()
        )
        .toSorted()
        .join('; ');

/** The attributes of an element as they are compared, sorted by name. */
const readAttributes = (
    element: DefaultTreeAdapterTypes.Element,
    isReference: boolean
): Map<string, string> => {
    const read = element.attrs.flatMap(({ name, value }): [string, string][] => {
        // Ours are listeners.
        if (isReference && name.startsWith('on')) return [];
        if (name !== 'class' && name !== 'style') return [[name, value]];
        const sorted = name === 'class' ? sortWords(value) : sortDeclarations(value);
        // css-ui has rules for an element without the attribute, so an empty one of ours counts.
        return isReference && sorted === '' ? [] : [[name, sorted]];
    });
    return new Map(read.toSorted(([a], [b]) => (a < b ? -1 : 1)));
};

/** Builds the tree that is compared: no comments, and white space as gaps. */
const readNode = (
    node: DefaultTreeAdapterTypes.ParentNode,
    isReference: boolean
): Pick<MarkupElement, 'children' | 'gaps'> => {
    const children: MarkupElement['children'] = [];
    const gaps: Gap[] = ['none'];
    let text = '';

    /** Ends a run of text: comments inside it are gone, so its pieces are one. */
    const endText = () => {
        const words = text.replaceAll(SPACES, ' ').replaceAll(/^ | $/g, '');
        const start = text.search(/[^ \t\r\n\f]/);
        const [before, after] =
            start === -1 ? [text, ''] : [text.slice(0, start), TRAILING.exec(text)![0]];
        text = '';
        gaps.push(joinGaps(gaps.pop()!, gapOf(before, isReference)));
        if (start === -1) return;
        children.push(words);
        gaps.push(gapOf(after, isReference));
    };

    for (const child of node.childNodes) {
        if ('value' in child) text += child.value;
        else if ('tagName' in child) {
            endText();
            children.push({
                tag: child.tagName.startsWith(NEUTRAL)
                    ? child.tagName.slice(NEUTRAL.length)
                    : child.tagName,
                attributes: readAttributes(child, isReference),
                ...readNode(child, isReference)
            });
            gaps.push('none');
        }
    }
    endText();
    return { children, gaps };
};

/** Reads one html text. */
const readMarkup = (html: string, isReference: boolean): MarkupElement => ({
    tag: '',
    attributes: new Map(),
    ...readNode(
        parseFragment(html.replaceAll(SELECT_TAG, (_, slash, tag) => `<${slash}${NEUTRAL}${tag}`)),
        isReference
    )
});

/** Whether an exception may name this attribute: it only ever adds to what a reader hears. */
export const mayAdd = (tag: string, attribute: string): boolean =>
    attribute === 'role' ||
    attribute.startsWith('aria-') ||
    (attribute === 'value' && tag === 'input');

/** Every element below one, itself included. */
const elementsOf = (element: MarkupElement): MarkupElement[] => [
    element,
    ...element.children.flatMap((child) => (typeof child === 'string' ? [] : elementsOf(child)))
];

/** The ids an attribute names. */
const referencesIn = (name: string, value: string): string[] => [
    ...(REFERENCES.has(name) ? value.split(SPACES) : []),
    ...(name === 'href' && value.startsWith('#') ? [value.slice(1)] : []),
    ...[...value.matchAll(URL_REFERENCE)].map((match) => match[2])
];

/** Removes ids nothing refers to, and numbers the rest and what names them by first appearance. */
const numberIds = (root: MarkupElement): void => {
    const elements = elementsOf(root);
    const ids = new Set(elements.flatMap(({ attributes }) => attributes.get('id') ?? []));
    const named = new Set(
        elements.flatMap(({ attributes }) =>
            [...attributes].flatMap(([name, value]) => referencesIn(name, value))
        )
    );
    const numbers = new Map<string, string>();
    const numberOf = (id: string): string => {
        // One outside the region stays as it is written.
        if (!ids.has(id)) return id;
        if (!numbers.has(id)) numbers.set(id, `id-${numbers.size + 1}`);
        return numbers.get(id)!;
    };

    for (const { attributes } of elements)
        for (const [name, value] of attributes) {
            if (name === 'id' && !named.has(value)) attributes.delete(name);
            else if (name === 'id') attributes.set(name, numberOf(value));
            else if (REFERENCES.has(name))
                attributes.set(
                    name,
                    value
                        .split(SPACES)
                        .map((id) => numberOf(id))
                        .join(' ')
                );
            else if (name === 'href' && value.startsWith('#'))
                attributes.set(name, `#${numberOf(value.slice(1))}`);
            else
                attributes.set(
                    name,
                    value.replaceAll(
                        URL_REFERENCE,
                        (_, _quote, id: string) => `url(#${numberOf(id)})`
                    )
                );
        }
};

/** Walks both trees side by side, as far as they line up, and evens out what may differ. */
const align = (
    [reference, current]: [MarkupElement, MarkupElement],
    rules: readonly AddsRule[],
    result: Pick<MarkupComparison, 'added' | 'conflicts'>,
    place = ''
): void => {
    for (const rule of rules) {
        if (rule.tag !== reference.tag) continue;
        for (const attribute of rule.attributes) {
            const [before, after] = [reference, current].map(({ attributes }) =>
                attributes.get(attribute)
            );
            if (before !== undefined && before !== after)
                result.conflicts.push(
                    `${place}: css-ui has ${attribute}="${before}", ours ${after === undefined ? 'has none' : `"${after}"`}`
                );
            if (before !== undefined || after === undefined || !mayAdd(rule.tag, attribute))
                continue;
            current.attributes.delete(attribute);
            result.added.push({ rule, attribute, value: after, place });
        }
    }

    for (const [index, gap] of reference.gaps.entries())
        // Where css-ui breaks the line, ours may have a space or none.
        if (gap === 'break' && index in current.gaps) current.gaps[index] = 'break';

    if (BLOCKS.has(reference.tag))
        // Prettier breaks a long line there. Beside an inline element the space still counts.
        for (const [gap, child] of [
            [0, reference.children.at(0)],
            [reference.children.length, reference.children.at(-1)]
        ] as const) {
            if (child === undefined || (typeof child !== 'string' && !BLOCKS.has(child.tag)))
                continue;
            if (reference.gaps[gap] === 'none' && current.gaps.at(gap) === 'space')
                current.gaps[gap] = 'none';
        }

    const counts = new Map<string, number>();
    for (const [index, child] of reference.children.entries()) {
        const other = current.children.at(index);
        if (typeof child === 'string') continue;
        const count = (counts.get(child.tag) ?? 0) + 1;
        counts.set(child.tag, count);
        if (typeof other !== 'object' || other.tag !== child.tag) continue;
        const step = `${child.tag}${count > 1 ? `:${count}` : ''}`;
        align([child, other], rules, result, place ? `${place} > ${step}` : step);
    }
};

/** Writes a tree as text: one line per tag, text and space. */
const write = ({ children, gaps }: MarkupElement, depth = 0): string[] => {
    const indent = '    '.repeat(depth);
    const gapLine = (index: number) => (gaps[index] === 'space' ? [`${indent}(space)`] : []);
    return [
        ...children.flatMap((child, index) => {
            if (typeof child === 'string') return [...gapLine(index), `${indent}"${child}"`];
            const attributes = [...child.attributes].map(([name, value]) => ` ${name}="${value}"`);
            return [
                ...gapLine(index),
                `${indent}<${child.tag}${attributes.join('')}>`,
                ...write(child, depth + 1)
            ];
        }),
        ...gapLine(children.length)
    ];
};

/**
 * Brings css-ui's html and ours into one form. They are equal markup when `reference` and
 * `current` are the same text and there is no conflict.
 *
 * @param reference - css-ui's html, after its `markup` exceptions
 * @param current - ours, from the server renderer
 * @param rules - the `adds` exceptions of this drawing
 */
export const compareMarkup = (
    reference: string,
    current: string,
    rules: readonly AddsRule[] = []
): MarkupComparison => {
    const trees: [MarkupElement, MarkupElement] = [
        readMarkup(reference, true),
        readMarkup(current, false)
    ];
    const result = { added: [], conflicts: [] };
    align(trees, rules, result);
    // Last: an added `aria-labelledby` that was taken off must not keep its id alive.
    for (const tree of trees) numberIds(tree);
    const [before, after] = trees.map((tree) => write(tree).join('\n'));
    return { reference: before, current: after, ...result };
};
