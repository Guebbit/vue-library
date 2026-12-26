/**
 * @module
 * Themes to start from. Each of these passes every pair of `checksOf`, on both pages.
 */
import type { Theme } from './model.ts';

/** By the name on its button. */
export const PRESETS: Readonly<Record<string, Theme>> = {
    // The blue of css-ui's guide to theming.
    Harbour: {
        light: {
            primary: { color: '005ac8', active: '003c8c' },
            secondary: { color: '7a4a00', active: '553300' },
            success: { color: '166534', active: '0f4a25' },
            error: { color: 'b91c1c', active: '861212' },
            surface: { color: 'ffffff', text: '141414' }
        },
        dark: {
            primary: { color: '78aaff', active: 'a0c3ff' },
            secondary: { color: 'f5b860', active: 'ffd394' },
            success: { color: '6ee7a0', active: 'a2f3c3' },
            error: { color: 'fca5a5', active: 'ffc9c9' },
            surface: { color: '18181b', text: 'f0f0f0' }
        }
    },
    Forest: {
        light: {
            primary: { color: '1f6b3a' },
            secondary: { color: '7f4310' },
            success: { color: '0b5f59' },
            error: { color: 'a61b1b' },
            surface: { color: 'faf8f2', text: '1d2419' }
        },
        dark: {
            primary: { color: '8fd6a4' },
            secondary: { color: 'e9b27a' },
            success: { color: '5eead4' },
            error: { color: 'f7a8a0' },
            surface: { color: '14201a', text: 'e9f0ea' }
        }
    },
    Plum: {
        light: {
            primary: { color: '86198f', active: '5f1066' },
            secondary: { color: '0e6377', active: '0a4757' },
            success: { color: '166534', active: '0f4a25' },
            error: { color: 'b3261e', active: '7f1a14' },
            surface: { color: 'fffbff', text: '22131f' }
        },
        dark: {
            primary: { color: 'f0abfc', active: 'f8d0fe' },
            secondary: { color: '7dd3e8', active: 'b0e6f3' },
            success: { color: '86efac', active: 'bbf7d0' },
            error: { color: 'ffb4ab', active: 'ffd5cf' },
            surface: { color: '1f1420', text: 'f6ecf4' }
        }
    },
    Ink: {
        light: {
            primary: { color: '18181b' },
            secondary: { color: '6b4e16' },
            success: { color: '1a6334' },
            error: { color: 'b3261e' },
            surface: { color: 'ffffff', text: '18181b' }
        },
        dark: {
            primary: { color: 'fafafa' },
            secondary: { color: 'e7c98a' },
            success: { color: '8fd8a8' },
            error: { color: 'ffb4ab' },
            surface: { color: '09090b', text: 'fafafa' }
        }
    }
};
