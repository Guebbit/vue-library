<script setup lang="ts">
import { UiButton, UiCardEventMinimal } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region mobile: stacked -->
    <UiCardEventMinimal
        date="2014-02-16"
        locale="en"
        title="Conference in Amsterdam"
        stacked
        animate="hover"
    >
        <template #actions>
            <UiButton shape="pill" animate="hover">
                <template #icon>
                    <svg viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                    </svg>
                </template>
                Tickets
            </UiButton>
        </template>
    </UiCardEventMinimal>
    <!-- #endregion mobile -->
</template>
