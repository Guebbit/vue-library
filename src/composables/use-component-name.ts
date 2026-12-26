/**
 * @module
 * Whose warning it is, for the composables that are not told.
 */
import { getCurrentInstance } from 'vue';

/** The Vue name of the component whose `setup` runs: `UiInput`. */
export const useComponentName = (): string => getCurrentInstance()?.type.name ?? 'component';
