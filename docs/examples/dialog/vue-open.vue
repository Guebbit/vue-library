<script setup lang="ts">
import { onBeforeUnmount, ref } from 'vue';
import { UiButton, UiDialog, UiField, UiInput, UiInputSelectList } from '@guebbit/vue-ui';

const isOpen = ref(false);

const answer = ref('nothing yet');

const isSaving = ref(false);

const saved = ref(0);

let timer: ReturnType<typeof setTimeout> | undefined;

/** Stands for a request to your server. */
const save = () => {
    isSaving.value = true;
    timer = setTimeout(() => {
        isSaving.value = false;
        isOpen.value = false;
        saved.value += 1;
    }, 600);
};

onBeforeUnmount(() => clearTimeout(timer));

const isSecondOpen = ref(false);

const stops = ref<string[]>([]);

const cities = [
    { value: 'lisbon', label: 'Lisbon' },
    { value: 'bergen', label: 'Bergen' }
];
</script>

<template>
    <!-- #region bound: v-model -->
    <UiButton animate="hover" @click="isOpen = true">Open the dialog</UiButton>
    <UiDialog v-model:open="isOpen" title="Your trip is booked" closedby="any">
        <p>Two seats on the night train to Porto.</p>
        <template #actions>
            <UiButton variant="tonal" animate="hover">Print</UiButton>
            <UiButton animate="hover" @click="isOpen = false">Fine</UiButton>
        </template>
    </UiDialog>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}</output>
    </div>
    <!-- #endregion bound -->
    <!-- #region confirm: which button -->
    <UiButton variant="tonal" animate="hover" @click="isOpen = true">Delete 3 photos</UiButton>
    <UiDialog
        v-model:open="isOpen"
        title="Delete 3 photos?"
        form-scope="actions"
        @close="(value) => (answer = value || 'no button')"
    >
        <p>They leave every album too.</p>
        <template #actions>
            <UiButton type="submit" variant="tonal" animate="hover" autofocus>Keep them</UiButton>
            <UiButton type="submit" animate="hover" value="delete">Delete</UiButton>
        </template>
    </UiDialog>
    <div>
        Closed by: <output aria-label="Closed by">{{ answer }}</output>
    </div>
    <!-- #endregion confirm -->
    <!-- #region saving: a form that saves -->
    <UiButton variant="tonal" animate="hover" @click="isOpen = true">Add an address</UiButton>
    <UiDialog
        v-model:open="isOpen"
        title="New address"
        form-scope="all"
        :content-attrs="{ style: { display: 'grid', gap: '16px' } }"
        @submit.prevent="save"
    >
        <UiField label="Street" required><UiInput autofocus /></UiField>
        <UiField label="City" required><UiInput /></UiField>
        <template #actions>
            <UiButton type="submit" animate="hover" :loading="isSaving">Save</UiButton>
        </template>
    </UiDialog>
    <div>
        Saved: <output aria-label="Saved">{{ saved }}</output>
    </div>
    <!-- #endregion saving -->
    <!-- #region nested: one over the other -->
    <UiButton variant="tonal" animate="hover" @click="isOpen = true">Plan a trip</UiButton>
    <UiDialog v-model:open="isOpen" title="Your trip">
        <UiInputSelectList v-model="stops" label="Stops" :options="cities" multiple popover />
        <template #actions>
            <UiButton animate="hover" @click="isSecondOpen = true">Ask for help</UiButton>
        </template>
    </UiDialog>
    <UiDialog v-model:open="isSecondOpen" title="Help" size="sm">
        <p>Call us from nine to five.</p>
    </UiDialog>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}, {{ isSecondOpen }}</output>
    </div>
    <!-- #endregion nested -->
</template>
