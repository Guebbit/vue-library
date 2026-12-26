<script setup lang="ts">
import { UiHighlightRollup, type UiHighlightRollupProps } from '@guebbit/vue-ui';

defineProps<{ values: UiHighlightRollupProps }>();
</script>

<template>
    <UiHighlightRollup
        v-bind="values"
        style="
            display: inline-grid;
            place-content: center;
            gap: 48px;
            width: 220px;
            height: 200px;
            text-align: center;
        "
    >
        <strong>Stage door</strong>
        <span>from 20:30</span>
    </UiHighlightRollup>
</template>
