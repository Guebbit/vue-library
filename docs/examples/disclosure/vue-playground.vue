<script setup lang="ts">
import { UiDisclosure, type UiDisclosureProps } from '@guebbit/vue-ui';
defineProps<{ values: UiDisclosureProps }>();
</script>

<template>
    <UiDisclosure v-bind="values"> Two nights, breakfast and the boat to the island. </UiDisclosure>
</template>
