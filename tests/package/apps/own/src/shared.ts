import { UiButton, UiInputSelect } from '@guebbit/vue-ui';
import { type ShallowRef, shallowRef } from 'vue';

/** What an app hands on to its other packages: each type has a name there. */
export const parts = { save: UiButton, size: UiInputSelect };

export const useSaveButton = (): ShallowRef<
    InstanceType<typeof UiButton> | undefined
> => shallowRef();
