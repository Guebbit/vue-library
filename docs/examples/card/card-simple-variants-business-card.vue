<script setup lang="ts">
import { UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region small -->
    <UiCard color="brand" class="custom-advanced-3">
        <img class="card-icon" alt="" src="/art/card-showcase-kite.svg" style="font-size: 10em" />
        <h3 class="card-title"><span>Lorem Ipsum</span></h3>
        <h4 class="card-subtitle"><span>Dolor sit amet</span></h4>
    </UiCard>
    <!-- #endregion small -->
    <!-- #region large -->
    <UiCard color="brand" actions-placement="content" class="custom-advanced-3">
        <template #title>
            <span>Lorem Ipsum</span>
        </template>
        <hr class="card-divider" />
        <img class="card-icon" alt="" src="/art/card-showcase-kite.svg" style="font-size: 15em" />
        <hr class="card-divider" />
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt
        </p>
        <hr class="card-divider" />
        <template #actions>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion large -->
</template>

<style>
.card.custom-advanced-3 {
    --main-color: 176 62 12;
    --on-main-color: 255 255 255;
    --shadow-color: 0 0 0;
    --card-divider-color: 255 255 255;
    text-shadow: 2px 2px 4px rgba(var(--shadow-color) / 0.4);
}

.card.custom-advanced-3 .card-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 12px;
}
</style>
