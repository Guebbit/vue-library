/**
 * @module
 * The stage of a story: the tiles of the docs' demo box, without the box.
 */
import { h, type VNodeChild } from 'vue';
import { holdLink } from '../../docs/.vitepress/theme/demo/hold-link.ts';

/** One tile. */
export interface Tile {
    caption: string;
    content: VNodeChild;
}

/** What a stage is told beside its tiles. */
export interface StageLook {
    /** The class of the page, whose own css counts on it. */
    pageClass: string;
    /** The measures of its demo. */
    min?: string;
    wide?: boolean;
    /** What the reader is told under it. */
    notes?: string[];
    /** Hears every click on it. */
    onClick?: (event: MouseEvent) => void;
}

/**
 * Draws the tiles.
 *
 * @param tiles - one for each region
 * @param look - of the stage
 */
export const stage = (
    tiles: Tile[],
    { pageClass, min = '15em', wide, notes, onClick }: StageLook
) =>
    h('div', { class: pageClass }, [
        h(
            'div',
            {
                class: ['demo-tiles', { 'demo-tiles-wide': wide }],
                style: { '--demo-min': min },
                onClick: (event: MouseEvent) => {
                    onClick?.(event);
                    // The address of an example is made up: following it would lose the story.
                    holdLink(event);
                }
            },
            tiles.map(({ caption, content }) =>
                h('figure', { class: 'demo-tile', key: caption }, [
                    h('div', { class: 'demo-live vp-raw' }, [content]),
                    caption ? h('figcaption', caption) : null
                ])
            )
        ),
        // Always there, or a screen reader does not hear the first one.
        notes &&
            h(
                'div',
                { class: 'story-notes', role: 'status' },
                notes.map((note) => h('p', { key: note }, note))
            )
    ]);
