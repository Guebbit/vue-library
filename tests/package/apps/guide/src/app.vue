<script setup lang="ts">
import { ref } from 'vue';
import BrandButton from './brand-button.vue';
import RoundButton from './round-button.vue';
import { SaveButton } from './save-button';

const saved = ref(0);
</script>

<template>
    <BrandButton />
    <RoundButton />
    <SaveButton data-testid="save" @save="saved++" />
    <output>{{ saved }}</output>
</template>
