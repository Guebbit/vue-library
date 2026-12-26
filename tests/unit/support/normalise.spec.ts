/**
 * What the comparison of markup forgives and what it does not: one case per row of its table, and
 * each mistake it has to show. The first text of a case is css-ui's, the second ours.
 */
// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { compareMarkup } from '../../support/examples/normalise';

/** Whether two html texts count as the same markup. */
const isEqual = (reference: string, current: string): boolean => {
    const result = compareMarkup(reference, current);
    return result.reference === result.current && result.conflicts.length === 0;
};

describe('what only the writing differs in', () => {
    it.each([
        ['comments', '<p>a<!-- note -->b</p>', '<!--[--><p>ab<!----></p><!--]-->'],
        ['a line break between tags', '<ul>\n    <li></li>\n</ul>', '<ul><li></li></ul>'],
        ['our space where css-ui breaks the line', '<p>\n    A\n</p>', '<p> A </p>'],
        ['no space where css-ui breaks the line', '<p>\n    A\n</p>', '<p>A</p>'],
        ['our space between tags there', '<b>1</b>\n<b>2</b>', '<b>1</b> <b>2</b>'],
        ['our space at the edges of a block element', '<p>one two</p>', '<p> one two </p>'],
        ['a line break inside a text', '<p>one\n    two</p>', '<p>one two</p>'],
        ['the order of attributes', '<a id="x" href="/y">z</a>', '<a href="/y">z</a>'],
        ['the order of classes', '<p class="b  a"></p>', '<p class="a b"></p>'],
        [
            'the writing of a style',
            '<p style="--b:1;color : red;"></p>',
            '<p style="color:red;--b: 1"></p>'
        ],
        [
            'a style with `;` in a url',
            '<p style="background: url(\'data:a;b\'); top: 0"></p>',
            '<p style="top:0;background:url(\'data:a;b\');"></p>'
        ],
        ["an empty class or style of css-ui's", '<p class="" style=""></p>', '<p></p>'],
        [
            'a rich select',
            '<select>\n<option><b>one</b></option>\n</select>',
            '<select><option><b>one</b></option></select>'
        ],
        [
            'the ids and what names them',
            '<input id="a" aria-describedby="b c"><label for="a"></label><p id="b"></p><p id="c"></p>',
            '<input id="v-0" aria-describedby="v-1 v-2"><label for="v-0"></label><p id="v-1"></p><p id="v-2"></p>'
        ],
        [
            'an id named in an address or a picture',
            '<a href="#x">to</a><i id="x"></i><path fill="url(#g)"></path><i id="g"></i>',
            '<a href="#v1">to</a><i id="v1"></i><path fill="url(#v2)"></path><i id="v2"></i>'
        ],
        [
            'the id of a dialog and its button',
            '<button commandfor="d"></button><dialog id="d"></dialog>',
            '<button commandfor="v-0"></button><dialog id="v-0"></dialog>'
        ],
        ['an id nothing refers to, in css-ui', '<p id="x"></p>', '<p></p>'],
        ['an id nothing refers to, in ours', '<p></p>', '<p id="v-0"></p>'],
        ["a listener in css-ui's html", '<form onsubmit="return false"></form>', '<form></form>']
    ])('is equal: %s', (_, reference, current) => {
        expect(isEqual(reference, current)).toBe(true);
    });
});

describe('what is a difference', () => {
    it.each([
        ['a renamed class', '<p class="a b"></p>', '<p class="a c"></p>'],
        ['a wrapper', '<p><b>x</b></p>', '<p><span><b>x</b></span></p>'],
        ['a lost `type`', '<button type="button"></button>', '<button></button>'],
        ['a lost space between two words', '<p>one two</p>', '<p>onetwo</p>'],
        ['a lost space beside a tag', '<p>one <b>two</b></p>', '<p>one<b>two</b></p>'],
        ['a space css-ui does not have', '<b>DAY</b>', '<b> DAY </b>'],
        [
            'a space beside an inline element at the edge of a block',
            '<p><b>one</b> two</p>',
            '<p> <b>one</b> two</p>'
        ],
        ['a space between two words in a block', '<p>onetwo</p>', '<p>one two</p>'],
        ['a line break css-ui does not have', '<b>DAY</b>', '<b>\nDAY</b>'],
        ['a no-break space that became a plain one', '<p>1\u00A0€</p>', '<p>1 €</p>'],
        ['our empty class', '<p></p>', '<p class=""></p>'],
        ['our empty style', '<p style=""></p>', '<p style=""></p>'],
        [
            'an element missing inside an option',
            '<select><option><b>one</b></option></select>',
            '<select><option>one</option></select>'
        ],
        [
            'an optgroup that became an option',
            '<select><optgroup></optgroup></select>',
            '<select><option></option></select>'
        ],
        [
            'a lost id that a `for` points at',
            '<label for="a"></label><input id="a">',
            '<label for="v-0"></label><input>'
        ],
        [
            'a `for` that points at the wrong element',
            '<label for="a"></label><input id="a"><input id="b"><p aria-labelledby="b"></p>',
            '<label for="b"></label><input id="a"><input id="b"><p aria-labelledby="a"></p>'
        ],
        ['another id outside the region', '<a href="#top"></a>', '<a href="#end"></a>'],
        ['a listener written as an attribute', '<p></p>', '<p onclick="x()"></p>'],
        ['an aria attribute', '<p></p>', '<p aria-label="x"></p>'],
        ['the value of an attribute', '<a target="a"></a>', '<a target="b"></a>'],
        ['a missing element at the end', '<b></b><i></i>', '<b></b>']
    ])('is red: %s', (_, reference, current) => {
        expect(isEqual(reference, current)).toBe(false);
    });

    it('shows one line per element, so a diff names the place', () => {
        const { reference, current } = compareMarkup(
            '<p class="b a">\n    one <b>two</b>\n</p>',
            '<p class="a b"> one<b>two</b></p>'
        );

        expect(reference).toBe('<p class="a b">\n    "one"\n    (space)\n    <b>\n        "two"');
        expect(current).toBe('<p class="a b">\n    "one"\n    <b>\n        "two"');
    });
});
