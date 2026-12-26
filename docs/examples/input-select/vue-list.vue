<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import { UiButton, UiInputSelectList } from '@guebbit/vue-ui';

const stops = [
    {
        label: 'By the sea',
        options: [
            { value: 'malaga', label: 'Málaga', note: '2 nights' },
            { value: 'bergen', label: 'Bergen', note: 'the fish market' },
            { value: 'porto', label: 'Porto', note: 'six bridges' }
        ]
    },
    {
        label: 'Inland',
        options: [
            { value: 'bologna', label: 'Bologna', note: '40 km of arcades' },
            { value: 'zurich', label: 'Zürich', note: 'on a lake' }
        ]
    }
];

const days = Array.from({ length: 30 }, (_, index) => ({
    value: index + 1,
    label: `Day ${index + 1}`
}));

const chosen = ref<string[]>([]);

const lying = ref<string[]>([]);

const booked = ref([3, 27]);

const isOpen = ref(false);

const seat = ref('window');

const seats = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle' }
];

const dialog = useTemplateRef<HTMLDialogElement>('dialog');
</script>

<template>
    <!-- #region filter -->
    <UiInputSelectList
        v-model="chosen"
        label="Stops"
        :options="stops"
        multiple
        filterable
        variant="outlined"
        animate="hover"
        style="width: 17em"
    />
    <div>
        Stops held: <output aria-label="Stops held">{{ chosen.join(', ') || 'none' }}</output>
    </div>
    <!-- #endregion filter -->
    <!-- #region popover: over everything -->
    <UiInputSelectList
        v-model="lying"
        label="Stops"
        :options="stops"
        multiple
        popover
        filterable
        variant="outlined"
        animate="hover"
        style="width: 17em"
    />
    <div>
        Stops held: <output aria-label="Stops held">{{ lying.join(', ') || 'none' }}</output>
    </div>
    <!-- #endregion popover -->
    <!-- #region long: 30 options -->
    <div style="display: grid; gap: 12px; justify-items: start">
        <UiInputSelectList
            v-model="booked"
            label="Days"
            :options="days"
            multiple
            removable
            variant="outlined"
            animate="hover"
            style="width: 17em"
        />
        <UiInputSelectList
            v-model="booked"
            label="Days, counted"
            :options="days"
            multiple
            compact
            count-text="days chosen"
            variant="outlined"
            animate="hover"
            style="width: 17em"
        />
    </div>
    <!-- #endregion long -->
    <!-- #region open: opened by your code -->
    <UiButton variant="tonal" animate="hover" @click="isOpen = !isOpen">{{
        isOpen ? 'Close the list' : 'Open the list'
    }}</UiButton>
    <UiInputSelectList
        v-model="seat"
        v-model:open="isOpen"
        label="Seat"
        :options="seats"
        variant="outlined"
        animate="hover"
        style="width: 14em"
    />
    <div>
        Is open: <output aria-label="Is open">{{ isOpen }}</output>
    </div>
    <!-- #endregion open -->
    <!-- #region dialog: in a dialog -->
    <UiButton variant="tonal" animate="hover" @click="dialog?.showModal()">Plan a trip</UiButton>
    <dialog ref="dialog" aria-label="Trip" style="min-width: 21em; min-height: 21em; padding: 24px">
        <div style="display: grid; gap: 12px; justify-items: start">
            <UiInputSelectList
                label="Stops"
                :options="stops"
                multiple
                filterable
                variant="outlined"
                animate="hover"
                style="width: 17em"
            />
            <UiInputSelectList
                label="Way back"
                :options="stops"
                multiple
                popover
                filterable
                variant="outlined"
                animate="hover"
                style="width: 17em"
            />
            <UiButton variant="tonal" animate="hover" @click="dialog?.close()">Done</UiButton>
        </div>
    </dialog>
    <!-- #endregion dialog -->
</template>
