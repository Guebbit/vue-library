/** Two html texts that differ in the order of their attributes alone are the same. */
import { expect, it } from 'vitest';
import { sortAttributes } from '../../support/unit/sort-attributes';

it('takes the order of attributes for no difference, inside too', () => {
    expect(sortAttributes('<p id="a" class="b"><img src="/c.svg" alt=""></p>')).toBe(
        sortAttributes('<p class="b" id="a"><img alt="" src="/c.svg"></p>')
    );
});

it.each([
    ['a value', '<p class="b" id="x"></p>'],
    ['an attribute less', '<p class="b"></p>'],
    ['the order of classes', '<p class="c b" id="a"></p>']
])('still sees %s', (_name, other) => {
    expect(sortAttributes('<p id="a" class="b c"></p>')).not.toBe(sortAttributes(other));
});
