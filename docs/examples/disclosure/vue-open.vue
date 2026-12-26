<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDisclosure, UiDisclosureGroup } from '@guebbit/vue-ui';

const isOpen = ref(false);

const days = ref([true, false, false]);
</script>

<template>
    <!-- #region bound: one -->
    <div style="display: grid; gap: 16px; width: 24em; max-width: 100%">
        <UiDisclosure v-model:open="isOpen" label="What is in the price?" animate="hover">
            Two nights, breakfast and the boat to the island.
        </UiDisclosure>
        <div>
            <UiButton
                variant="tonal"
                animate="hover"
                :aria-expanded="isOpen"
                @click="isOpen = !isOpen"
            >
                Open or close
            </UiButton>
        </div>
        <div>
            Open: <output aria-label="Open">{{ isOpen }}</output>
        </div>
    </div>
    <!-- #endregion bound -->
    <!-- #region group -->
    <div style="display: grid; gap: 16px; width: 24em; max-width: 100%">
        <UiDisclosureGroup animate="hover">
            <UiDisclosure v-model:open="days[0]" label="Day 1">
                We walk along the old wall to the lighthouse.
            </UiDisclosure>
            <UiDisclosure v-model:open="days[1]" label="Day 2">
                By bicycle around the salt lake.
            </UiDisclosure>
            <UiDisclosure v-model:open="days[2]" label="Day 3 (sold out)" disabled>
                A slow climb through the vineyards.
            </UiDisclosure>
        </UiDisclosureGroup>
        <div>
            <UiButton
                variant="tonal"
                animate="hover"
                :aria-expanded="days[1]"
                @click="days[1] = true"
            >
                Show day 2
            </UiButton>
        </div>
        <div>
            Open days: <output aria-label="Open days">{{ days.join(', ') }}</output>
        </div>
    </div>
    <!-- #endregion group -->
</template>
