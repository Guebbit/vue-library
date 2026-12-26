<script setup lang="ts">
import { UiCardDiorama } from '@guebbit/vue-ui';
</script>

<template>
    <UiCardDiorama
        overline="Own drawing"
        title="Three hills"
        animate="hover"
        tabindex="0"
        style="max-width: 420px"
    >
        <template #layers>
            <svg
                viewBox="0 0 400 300"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
                style="--card-diorama-depth: 4"
            >
                <rect width="400" height="300" fill="#f6c28b" />
                <circle cx="270" cy="90" r="34" fill="#fff3d6" />
            </svg>
            <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path d="M0 190Q110 90 210 180T400 150V300H0Z" fill="#b56a6a" />
            </svg>
            <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <path d="M0 250Q130 160 260 240T400 220V300H0Z" fill="#4a2f4f" />
            </svg>
        </template>
    </UiCardDiorama>
</template>
