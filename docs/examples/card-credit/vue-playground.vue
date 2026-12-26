<script setup lang="ts">
import { UiCardCredit, type UiCardCreditProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardCreditProps }>();
</script>

<template>
    <UiCardCredit v-bind="values">
        <template #logo>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCardCredit>
</template>
