<script setup lang="ts">
import { UiButton, UiCardEventMinimal } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region border-active: always -->
    <UiCardEventMinimal
        date="2014-02-16"
        locale="en"
        title="Conference in Amsterdam"
        line="always"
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
    <!-- #endregion border-active -->
    <!-- #region border-on-hover: hover -->
    <UiCardEventMinimal
        date="2014-02-16"
        locale="en"
        title="Conference in Amsterdam"
        line="hover"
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
    <!-- #endregion border-on-hover -->
    <!-- #region border-on-active: active -->
    <UiCardEventMinimal
        date="2014-02-16"
        locale="en"
        title="Conference in Amsterdam"
        line="active"
        animate="active"
        active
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
    <!-- #endregion border-on-active -->
</template>
