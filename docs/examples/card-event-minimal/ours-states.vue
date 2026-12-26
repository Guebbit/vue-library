<script setup lang="ts">
import { UiButton, UiCardEventMinimal } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiCardEventMinimal
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        color="brand"
        animate="always"
    >
        <template #actions>
            <UiButton shape="pill" color="surface" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4Z" />
                    </svg>
                </template>
                Tickets
            </UiButton>
        </template>
    </UiCardEventMinimal>
    <!-- #endregion always -->
    <!-- #region disabled -->
    <UiCardEventMinimal
        date="2030-08-14"
        locale="en"
        title="Night sailing"
        color="brand"
        animate="hover"
        disabled
    >
        <template #actions>
            <UiButton shape="pill" color="surface" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M2 6h20v4a2 2 0 0 0 0 4v4H2v-4a2 2 0 0 0 0-4Z" />
                    </svg>
                </template>
                Tickets
            </UiButton>
        </template>
    </UiCardEventMinimal>
    <!-- #endregion disabled -->
    <!-- #region days: several days -->
    <UiCardEventMinimal
        date="2030-08-14"
        date-label="14 to 16 August 2030"
        locale="en"
        title="Harbour days"
        color="brand"
        animate="hover"
    >
        <template #date="{ monthShort, year }">
            <span>14–16</span>
            <span>{{ monthShort }}</span>
            <span>{{ year }}</span>
        </template>
    </UiCardEventMinimal>
    <!-- #endregion days -->
</template>
