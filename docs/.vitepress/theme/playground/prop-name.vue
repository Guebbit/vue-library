<script setup lang="ts">
/** The name of a prop or a variable: a long one breaks before a capital, `actions` and `Placement`. */
import { computed } from 'vue';

const { name } = defineProps<{ name: string }>();

const parts = computed(() => name.split(/(?=[A-Z])/));
</script>

<template>
    <template v-for="(part, index) in parts" :key="index"
        ><wbr v-if="index > 0" />{{ part }}</template
    >
</template>
