<script setup lang="ts">
import { UiCardEventMinimal } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region href -->
    <UiCardEventMinimal
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        href="#night-sailing"
        animate="hover"
    />
    <!-- #endregion href -->
    <!-- #region to: a route -->
    <UiCardEventMinimal
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        to="/events/night-sailing"
        animate="hover"
    />
    <!-- #endregion to -->
    <!-- #region current: the open page -->
    <UiCardEventMinimal
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        href="#here"
        current
        animate="active"
    />
    <!-- #endregion current -->
    <!-- #region disabled -->
    <UiCardEventMinimal
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        href="#night-sailing"
        animate="hover"
        disabled
    />
    <!-- #endregion disabled -->
</template>
