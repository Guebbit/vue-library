<script setup lang="ts">
import { UiFixture, type UiFixtureProps } from '../../../src/internal/fixture/UiFixture';

defineProps<{ values: UiFixtureProps }>();
</script>

<template>
    <UiFixture v-bind="values">Send message</UiFixture>
</template>
