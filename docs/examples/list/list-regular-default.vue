<script setup lang="ts">
import { UiList, UiListItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiList animate="hover">
        <UiListItem>
            <template #icon>
                <img alt="" src="https://placedog.net/100/100" />
            </template>
            With image
        </UiListItem>
        <UiListItem icon-placement="end">
            <template #icon>
                <img alt="" src="https://placedog.net/100/100" />
            </template>
            Reversed
        </UiListItem>
        <UiListItem>Text only</UiListItem>
        <UiListItem>
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            With icon
        </UiListItem>
        <UiListItem icon-placement="end">
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Reversed
        </UiListItem>
        <UiListItem>
            <template #icon><span>AAA</span></template>
            With simple text
        </UiListItem>
        <UiListItem icon-placement="end">
            <template #icon><span>AAA</span></template>
            Reversed
        </UiListItem>
        <UiListItem>
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Long text: lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
            sit dolor
        </UiListItem>
        <UiListItem>
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            With BR: lorem ipsum sit dolor <br />
            lorem ipsum sit dolor
        </UiListItem>
    </UiList>
    <!-- #endregion default -->
    <!-- #region states -->
    <UiList :animate="['hover', 'active']">
        <UiListItem>
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Engaged on hover
        </UiListItem>
        <UiListItem active>
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Active
        </UiListItem>
        <UiListItem animate="always">
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Always engaged
        </UiListItem>
        <UiListItem disabled>
            <template #icon>
                <svg viewBox="0 0 24 24">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>
            Disabled
        </UiListItem>
    </UiList>
    <!-- #endregion states -->
</template>
