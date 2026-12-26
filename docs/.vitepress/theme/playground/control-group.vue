<script setup lang="ts">
/** One group of the panel. Closed, it names what is in it and says how much of it is set. */
defineProps<{
    title: string;
    /** Of its props or variables. */
    names: string[];
    /** How many of them have a value of the reader's. */
    setCount?: number;
    /** How it starts; from then on the browser holds it. */
    startsOpen?: boolean;
}>();
</script>

<template>
    <details class="demo-group" :open="startsOpen">
        <summary>
            <span class="demo-group-name">{{ title }}</span>
            <!-- For the eye: the controls themselves say their names. -->
            <span class="demo-group-names" aria-hidden="true">{{ names.join(', ') }}</span>
            <span v-if="setCount" class="demo-group-set">{{ setCount }} set</span>
        </summary>
        <slot />
    </details>
</template>
