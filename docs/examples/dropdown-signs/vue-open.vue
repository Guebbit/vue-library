<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDropdownItem, UiDropdownSigns } from '@guebbit/vue-ui';

const trails = ['Coast path', 'Old railway', 'Three lakes', 'Night walk'];

const isOpen = ref(false);

const chosen = ref('Old railway');

const months = Array.from({ length: 12 }, (_, month) =>
    new Date(Date.UTC(2030, month)).toLocaleString('en', { month: 'long', timeZone: 'UTC' })
);
</script>

<template>
    <!-- #region bound: one of several -->
    <div style="display: grid; gap: 16px; justify-items: center">
        <UiButton animate="hover" popovertarget="dropdown-signs-bound">Trails</UiButton>
        <UiDropdownSigns id="dropdown-signs-bound" v-model:open="isOpen" arrows>
            <UiDropdownItem
                v-for="name in trails"
                :key="name"
                :pressed="chosen === name"
                :keep-open="false"
                @click="chosen = name"
                >{{ name }}</UiDropdownItem
            >
        </UiDropdownSigns>
        <div>
            Your trail:
            <output aria-label="Your trail">{{ chosen }}, {{ isOpen ? 'open' : 'closed' }}</output>
        </div>
    </div>
    <!-- #endregion bound -->
    <!-- #region long: it scrolls -->
    <UiButton animate="hover" popovertarget="dropdown-signs-long">Month</UiButton>
    <UiDropdownSigns id="dropdown-signs-long" :vars="{ 'hue-step': -12, 'max-height': '24em' }">
        <UiDropdownItem v-for="month in months" :key="month">{{ month }}</UiDropdownItem>
    </UiDropdownSigns>
    <!-- #endregion long -->
</template>
