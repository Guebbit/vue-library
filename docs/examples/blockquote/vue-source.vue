<script setup lang="ts">
import { UiBlockquote } from '@guebbit/vue-ui';
</script>

<template>
    <UiBlockquote border="left" cite-url="https://example.com/fog">
        The fog comes on little cat feet.
        <template #cite>
            <a href="https://example.com/fog" style="color: inherit">Carl Sandburg</a>
        </template>
    </UiBlockquote>
</template>
