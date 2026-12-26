import { defineComponent } from 'vue';
import { UiButton } from '@guebbit/vue-ui';

export const SaveButton = defineComponent({
    name: 'SaveButton',
    emits: { save: () => true },
    setup:
        (_, { emit }) =>
        () => (
            <UiButton color="primary" onClick={() => emit('save')}>
                {{
                    icon: () => (
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M4 12l6 6L20 6" />
                        </svg>
                    ),
                    default: () => 'Save'
                }}
            </UiButton>
        )
});
