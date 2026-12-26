/**
 * @module
 * The script in the head of every page: the reader's theme is on before anything is drawn.
 */
import { readStart, wearTheme } from './worn.ts';

wearTheme(readStart());
