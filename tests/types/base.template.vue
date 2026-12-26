<script setup lang="ts">
/** The types of the base in a template. Compiled by `npm run type-check`, never run. */
import { UiFixture } from '../../src/internal/fixture/UiFixture';
</script>

<template>
    <UiFixture
        id="a"
        variant="tonal"
        color="primary"
        icon-only
        label="Save"
        :vars="{ 'main-color': '0 188 212' }"
        @press="(event) => event.clientX"
    >
        <template #icon><svg /></template>
    </UiFixture>

    <!-- @vue-expect-error `tonl` is no variant -->
    <UiFixture variant="tonl" />

    <!-- @vue-expect-error a colour nobody declared -->
    <UiFixture color="brand" />

    <!-- @vue-expect-error a triplet has no commas -->
    <UiFixture :vars="{ 'main-color': '0, 188, 212' }" />

    <!-- @vue-expect-error the event is a mouse event -->
    <UiFixture @press="(event) => event.nope" />
</template>
