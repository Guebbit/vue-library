<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDisclosureFold } from '@guebbit/vue-ui';

const isOpen = ref(false);

const steps = ref(['Feed the starter.', 'Mix flour, water and salt.']);

const more = ['Fold the dough four times.', 'Leave it a night in the cold.', 'Bake it dark.'];

const addStep = () => {
    const next = more.shift();
    if (next) steps.value.push(next);
};
</script>

<template>
    <!-- #region bound -->
    <div style="display: grid; gap: 16px; width: 22em; max-width: 100%">
        <UiDisclosureFold v-model:open="isOpen" label="What is in the box?" animate="hover">
            <template #panels>
                <div>One loaf of sourdough, a kilo, baked dark.</div>
                <div>Six rolls with seeds.</div>
                <div>A jar of the jam of the month.</div>
            </template>
        </UiDisclosureFold>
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
    <!-- #region list -->
    <div style="display: grid; gap: 16px; width: 22em; max-width: 100%">
        <UiDisclosureFold label="Sourdough at home" animate="hover" open>
            <template #panels>
                <div v-for="step in steps" :key="step">{{ step }}</div>
            </template>
        </UiDisclosureFold>
        <div>
            <UiButton variant="tonal" animate="hover" @click="addStep">Add a step</UiButton>
        </div>
        <div>
            Steps: <output aria-label="Steps">{{ steps.length }}</output>
        </div>
    </div>
    <!-- #endregion list -->
</template>
