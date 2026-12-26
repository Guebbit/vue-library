<script setup lang="ts">
import { UiFixture } from '../../../src/internal/fixture/UiFixture';
</script>

<template>
    <UiFixture to="/next">Next page</UiFixture>
    <UiFixture to="/other" disabled>Not yet</UiFixture>
    <div>
        Address: <output aria-label="Address">{{ $route.path }}</output>
    </div>
</template>
