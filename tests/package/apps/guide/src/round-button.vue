<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <UiButton
        :vars="{ padding: '16px', 'border-radius': '20px 4px' }"
        color="primary"
        animate="hover"
    >
        Book a table
    </UiButton>
</template>
