<script setup lang="ts">
import { UiCardTicket, type UiCardTicketProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardTicketProps }>();
</script>

<template>
    <UiCardTicket v-bind="values" />
</template>
