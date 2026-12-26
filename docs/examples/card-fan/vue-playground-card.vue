<script setup lang="ts">
import { UiCardFan, UiCardFanCard, type UiCardFanCardProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardFanCardProps }>();

const others = [
    { title: 'Still Lake', href: '#lake' },
    { title: 'Yours', href: '#yours' },
    { title: 'Old Grove', href: '#grove' }
];
</script>

<template>
    <UiCardFan :items="others" label="Three walks">
        <template #item="{ index }">
            <UiCardFanCard v-if="index === 1" v-bind="values" />
        </template>
    </UiCardFan>
</template>
