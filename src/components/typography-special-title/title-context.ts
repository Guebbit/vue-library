/**
 * @module
 * What a `UiTypographySpecialTitle` tells the parts inside it, for their warnings only and never for a
 * look. Private to the folder.
 */
import type { InjectionKey } from 'vue';

/** What the title provides. Functions, so a later change is seen. */
export interface TitleContext {
    /** Whether something can engage the title, and so show a part that appears. */
    canEngage: () => boolean;
    /** Whether the letters are painted by a gradient or a picture, which hides text on a fill. */
    paintsLetters: () => boolean;
}

/** The key a part looks its title up with. */
export const titleKey: InjectionKey<TitleContext> = Symbol('UiTypographySpecialTitle');
