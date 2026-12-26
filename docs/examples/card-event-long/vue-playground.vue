<script setup lang="ts">
import { UiButton, UiCardEventLong, type UiCardEventLongProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardEventLongProps }>();
</script>

<template>
    <UiCardEventLong v-bind="values">
        <p>Four hours on the water. The skipper is included.</p>
        <template #actions>
            <UiButton size="sm" variant="transparent">Details</UiButton>
            <UiButton size="sm" color="surface">Tickets</UiButton>
        </template>
    </UiCardEventLong>
</template>
