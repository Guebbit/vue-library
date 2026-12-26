<script setup lang="ts">
import { ref } from 'vue';
import { UiFixture } from '../../../src/internal/fixture/UiFixture';

const presses = ref(0);
</script>

<template>
    <UiFixture animate="hover" @press="presses += 1">Press</UiFixture>
    <UiFixture disabled @press="presses += 1">Disabled</UiFixture>
    <UiFixture loading @press="presses += 1">Loading</UiFixture>
    <div>
        Presses: <output aria-label="Presses">{{ presses }}</output>
    </div>
</template>
