<script setup lang="ts">
/** Beside a control: what the types refuse together with its present value. */
defineProps<{
    /** Its control is described by it. */
    id: string;
    clashes: string[];
}>();
</script>

<template>
    <p :id="id" class="demo-clash" role="status">
        <template v-for="other in clashes" :key="other">
            Not with <code>{{ other }}</code>: the types refuse it.
        </template>
    </p>
</template>

<style>
.vp-doc .demo-clash {
    margin: 0;
    color: var(--vp-c-warning-1);
    font: 12px/1.5 var(--vp-font-family-base);
}
</style>
