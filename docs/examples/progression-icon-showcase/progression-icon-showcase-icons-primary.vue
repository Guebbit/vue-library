<script setup lang="ts">
import { UiProgressionIconShowcase } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region icons -->
    <UiProgressionIconShowcase
        :items="['box', 'truck', 'house']"
        color="brand"
        label="Loading"
        :vars="{ size: '8em' }"
    >
        <template #item="{ item }">
            <svg v-if="item === 'box'" viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M12 2 22 7v10l-10 5L2 17V7zM4 8.6v7.2l7 3.5v-7.2zm16 0-7 3.5v7.2l7-3.5zM12 4.2 5.8 7.3 12 10.4l6.2-3.1z"
                />
            </svg>
            <svg v-else-if="item === 'truck'" viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M1 5h13v3h4l5 5v5h-2a3 3 0 0 1-6 0H9a3 3 0 0 1-6 0H1zm15 5v3h4.2l-3-3zM6 16.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m12 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3"
                />
            </svg>
            <svg v-else viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2 23 12h-3v10h-6v-7h-4v7H4V12H1z" />
            </svg>
        </template>
    </UiProgressionIconShowcase>
    <!-- #endregion icons -->
</template>
