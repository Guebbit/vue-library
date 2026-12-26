<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDialog, UiDropdown, UiDropdownItem } from '@guebbit/vue-ui';

const isOpen = ref(false);

const isDialogOpen = ref(false);

const count = ref(0);

const isWithWeekends = ref(false);

const range = ref('day');
</script>

<template>
    <!-- #region bound: v-model -->
    <UiButton animate="hover" popovertarget="dropdown-bound">Basket</UiButton>
    <UiDropdown id="dropdown-bound" v-model:open="isOpen">
        <UiDropdownItem @click="count++">Add one</UiDropdownItem>
        <UiDropdownItem disabled @click="count++">Add a box</UiDropdownItem>
        <UiDropdownItem href="#boxes" disabled @click="count++">See the boxes</UiDropdownItem>
        <UiDropdownItem keep-open @click="count++">Add one and stay</UiDropdownItem>
    </UiDropdown>
    <UiButton variant="tonal" animate="hover" :aria-expanded="isOpen" @click="isOpen = true">
        Open from the code
    </UiButton>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}</output>
    </div>
    <div>
        In the basket: <output aria-label="In the basket">{{ count }}</output>
    </div>
    <!-- #endregion bound -->
    <!-- #region chosen: on, off, one of two -->
    <UiButton animate="hover" popovertarget="dropdown-chosen">Show</UiButton>
    <UiDropdown id="dropdown-chosen">
        <UiDropdownItem :pressed="isWithWeekends" @click="isWithWeekends = !isWithWeekends">
            Weekends
        </UiDropdownItem>
        <UiDropdownItem :pressed="range === 'day'" :keep-open="false" @click="range = 'day'">
            One day
        </UiDropdownItem>
        <UiDropdownItem :pressed="range === 'week'" :keep-open="false" @click="range = 'week'">
            One week
        </UiDropdownItem>
    </UiDropdown>
    <div>
        Shown:
        <output aria-label="Shown">{{ range }}{{ isWithWeekends ? ', weekends' : '' }}</output>
    </div>
    <!-- #endregion chosen -->
    <!-- #region in-dialog: in a dialog -->
    <UiButton variant="tonal" animate="hover" @click="isDialogOpen = true">Your trip</UiButton>
    <UiDialog v-model:open="isDialogOpen" title="Your trip" size="sm">
        <UiButton variant="tonal" animate="hover" popovertarget="dropdown-in-dialog">
            Change it
        </UiButton>
        <UiDropdown id="dropdown-in-dialog" v-model:open="isOpen">
            <UiDropdownItem>An earlier train</UiDropdownItem>
            <UiDropdownItem>Another seat</UiDropdownItem>
        </UiDropdown>
    </UiDialog>
    <div>
        Open: <output aria-label="Open">{{ isDialogOpen }}, {{ isOpen }}</output>
    </div>
    <!-- #endregion in-dialog -->
</template>
