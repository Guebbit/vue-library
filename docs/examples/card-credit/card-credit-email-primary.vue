<script setup lang="ts">
import { UiCardCredit } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region email -->
    <UiCardCredit mode="email" holder="owner's name" email="owner@example.com" color="brand">
        <template #logo>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" /></svg>
        </template>
    </UiCardCredit>
    <!-- #endregion email -->
</template>
