<script setup lang="ts">
import { UiProgressionIconShowcase } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region inline -->
    <div role="status" style="display: flex; align-items: center; gap: 8px">
        <UiProgressionIconShowcase
            :items="['A', { src: 'https://placedog.net/50/50', alt: '' }, 'circle']"
            :vars="{ size: '2em' }"
            style="flex: none"
        >
            <template #item="{ item }">
                <svg v-if="item === 'circle'" viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
        </UiProgressionIconShowcase>
        <span>Loading the report</span>
    </div>
    <!-- #endregion inline -->
</template>
