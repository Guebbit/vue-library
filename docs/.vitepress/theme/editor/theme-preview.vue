<script setup lang="ts">
/** The components of the library in a theme: a row of the four roles, and a small scene. */
import { ref } from 'vue';
import {
    UiButton,
    UiCard,
    UiField,
    UiInput,
    UiInputChoiceCheckbox,
    UiInputChoiceSwitch,
    UiList,
    UiListItem
} from '@guebbit/vue-ui';

defineProps<{
    /** The row alone, which stays in view on a phone, or the scene. */
    part: 'strip' | 'scene';
}>();

const email = ref('');

const city = ref('Bergn');

const isQuiet = ref(true);

const hasBreakfast = ref(true);
</script>

<template>
    <div v-if="part === 'strip'" class="theme-preview theme-strip" role="group" aria-label="Roles">
        <UiButton color="primary" size="sm" animate="hover">Primary</UiButton>
        <UiButton color="secondary" size="sm" animate="hover">Secondary</UiButton>
        <UiButton color="success" size="sm" animate="hover">Success</UiButton>
        <UiButton color="error" size="sm" animate="hover">Error</UiButton>
    </div>
    <div v-else class="theme-preview theme-scene" role="group" aria-label="Preview">
        <div>
            <div class="theme-buttons">
                <UiButton color="primary" animate="hover">Filled</UiButton>
                <UiButton color="primary" variant="tonal" animate="hover">Tonal</UiButton>
                <UiButton color="primary" variant="outlined" animate="hover">Outlined</UiButton>
                <UiButton color="primary" variant="plain" animate="hover">Plain</UiButton>
            </div>
            <UiCard title="Across the lake" subtitle="Two hours, one sail">
                <p>The wind comes from the north and turns at noon.</p>
                <template #actions>
                    <UiButton color="primary" size="sm" animate="hover">Book</UiButton>
                    <UiButton color="secondary" size="sm" variant="plain" animate="hover">
                        Later
                    </UiButton>
                </template>
            </UiCard>
            <UiCard color="secondary" variant="tonal" title="Bring a jacket">
                <p>It is ten degrees colder on the water.</p>
            </UiCard>
        </div>
        <div>
            <UiField label="Email" hint="We send the tickets here.">
                <UiInput
                    v-model="email"
                    type="email"
                    autocomplete="off"
                    placeholder="name@example.com"
                    variant="outlined"
                    color="primary"
                    animate="hover"
                />
            </UiField>
            <UiField label="City" error="We know no such city.">
                <UiInput v-model="city" autocomplete="off" variant="outlined" animate="hover" />
            </UiField>
            <UiInputChoiceSwitch
                v-model="isQuiet"
                label="Quiet coach"
                color="primary"
                animate="hover"
            />
            <UiInputChoiceCheckbox
                v-model="hasBreakfast"
                label="Breakfast"
                color="success"
                animate="hover"
            />
            <UiList :animate="['hover', 'active']" color="primary">
                <UiListItem>Profile</UiListItem>
                <UiListItem active>Messages</UiListItem>
                <UiListItem>Settings</UiListItem>
            </UiList>
        </div>
    </div>
</template>
