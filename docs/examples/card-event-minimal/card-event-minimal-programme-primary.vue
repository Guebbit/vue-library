<script setup lang="ts">
import { UiButton, UiCardEventMinimal } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region programme -->
    <div style="display: grid; gap: 8px; width: 100%">
        <UiCardEventMinimal
            date="2027-08-12"
            locale="en"
            title="Shooting stars"
            color="brand"
            animate="hover"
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
        <UiCardEventMinimal
            date="2027-08-14"
            locale="en"
            title="Night sailing"
            color="brand"
            animate="hover"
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
        <UiCardEventMinimal
            date="2027-08-22"
            locale="en"
            title="Paper lanterns"
            color="brand"
            animate="hover"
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
        <UiCardEventMinimal
            date="2027-09-03"
            locale="en"
            title="The sound of planets"
            color="brand"
            animate="hover"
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
    </div>
    <!-- #endregion programme -->
</template>
