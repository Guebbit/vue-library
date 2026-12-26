/**
 * @module
 * The words of the catalogue, css-ui's: what `category` and `tags` of a page may say.
 */
import type { CatalogWord } from './types.ts';

/** What a visitor looks for. The order is the order of the buttons. */
export const CATEGORIES: CatalogWord[] = [
    { id: 'buttons', label: 'Buttons' },
    { id: 'forms', label: 'Form fields' },
    { id: 'cards', label: 'Cards' },
    { id: 'panels', label: 'Lists & panels' },
    { id: 'overlays', label: 'Overlays' },
    { id: 'text', label: 'Text & titles' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'animations', label: 'Animations' },
    { id: 'progress', label: 'Loaders & progress' }
];

/** What a component has, beside its category. */
export const TAGS: CatalogWord[] = [
    { id: 'new', label: 'New' },
    { id: 'base', label: 'Base for others' },
    { id: 'hover', label: 'Hover effect' },
    { id: 'loop', label: 'Always moving' },
    { id: 'image', label: 'With image' },
    { id: 'icon', label: 'With icon' },
    { id: 'event', label: 'Dates & events' }
];

/** css-ui's own choice for the first page, a bit of everything; the others follow by category. */
export const FIRST = [
    'button',
    'card',
    'card-foil',
    'panel-bento',
    'input-select',
    'card-ticket',
    'panel-aurora',
    'button-neon',
    'card-fan',
    'input-choice',
    'card-diorama',
    'card-book'
];
