import { UiButton } from '@guebbit/vue-ui';

/** Never loaded, only compiled: `/jsx-slots` refuses a slot the button does not have. */
export const wrongSlot = (
    <UiButton>
        {{
            // @ts-expect-error -- the slot is called `icon`
            icn: () => 'x'
        }}
    </UiButton>
);
