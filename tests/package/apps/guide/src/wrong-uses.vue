<script setup lang="ts">
import { UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- Never loaded, only compiled: a wrong use that passes is an error here. -->

    <!-- @vue-expect-error the app has no such role -->
    <UiButton color="brnad">Save</UiButton>

    <!-- @vue-expect-error the button has no such variable -->
    <UiButton :vars="{ paddding: '4px' }">Save</UiButton>

    <!-- @vue-expect-error an attribute nobody knows -->
    <UiButton testid="save">Save</UiButton>
</template>
