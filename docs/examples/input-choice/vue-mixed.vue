<script setup lang="ts">
import { computed, ref } from 'vue';
import { UiInputChoiceCheckbox } from '@guebbit/vue-ui';

const ALL = ['cabin', 'hold'];

const bags = ref<string[]>(['cabin']);

/** The box above: ticked when both are, and a press ticks or unticks both. */
const hasAll = computed({
    get: () => bags.value.length === ALL.length,
    set: (isTicked) => {
        bags.value = isTicked ? [...ALL] : [];
    }
});
</script>

<template>
    <div role="group" aria-label="Luggage" style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox
            v-model="hasAll"
            :indeterminate="bags.length > 0 && !hasAll"
            label="All luggage"
            animate="hover"
        />
        <div style="display: grid; gap: 4px; padding-inline-start: 28px">
            <UiInputChoiceCheckbox v-model="bags" value="cabin" label="Cabin bag" animate="hover" />
            <UiInputChoiceCheckbox
                v-model="bags"
                value="hold"
                label="Hold bag, 23 kg"
                animate="hover"
            />
        </div>
    </div>
    <div>
        Bags: <output aria-label="Bags">{{ bags.join(', ') || 'none' }}</output>
    </div>
</template>
