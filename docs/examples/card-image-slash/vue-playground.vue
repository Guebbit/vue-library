<script setup lang="ts">
import { UiButton, UiCardImageSlash, type UiCardImageSlashProps } from '@guebbit/vue-ui';

defineProps<{ values: UiCardImageSlashProps }>();
</script>

<template>
    <UiCardImageSlash v-bind="values">
        <p>Come before sunset. The path is flat.</p>
        <template #actions>
            <UiButton icon-only shape="rounded" label="Go up">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 16 12 8l8 8Z" />
                    </svg>
                </template>
            </UiButton>
            <UiButton icon-only shape="rounded" label="Go down">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M4 8l8 8 8-8Z" />
                    </svg>
                </template>
            </UiButton>
            <UiButton icon-only shape="rounded" label="Stop">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M6 6h12v12H6Z" />
                    </svg>
                </template>
            </UiButton>
        </template>
    </UiCardImageSlash>
</template>
