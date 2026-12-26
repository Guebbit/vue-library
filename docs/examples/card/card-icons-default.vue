<script setup lang="ts">
import { UiButton, UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region icons -->
    <UiCard animate="hover">
        <template #header>
            <img alt="" src="https://placedog.net/400/400" />
            <span class="card-title">Lorem Ipsum</span>
        </template>
        <small>Ut enim ad minim veniam</small>
        <small>Jan 1997 - Mar 2000</small>
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
        </p>
        <template #actions>
            <UiButton animate="hover">lorem</UiButton>
            <UiButton animate="hover">ipsum</UiButton>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #corner>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion icons -->
    <!-- #region icons2 -->
    <UiCard animate="hover" corner-column>
        <template #header>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <span class="card-title">Lorem Ipsum</span>
        </template>
        <small>Ut enim ad minim veniam</small>
        <small>Jan 1997 - Mar 2000</small>
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
        </p>
        <template #corner>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion icons2 -->
    <!-- #region icons3 -->
    <UiCard animate="hover">
        <template #header>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <span class="card-title">Lorem Ipsum</span>
        </template>
        <small>Ut enim ad minim veniam</small>
        <small>Jan 1997 - Mar 2000</small>
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
        </p>
        <div class="card-actions card-section-end">
            <UiButton animate="hover">lorem</UiButton>
            <UiButton animate="hover">ipsum</UiButton>
            <svg class="card-icon" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg class="card-icon" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </div>
        <template #actions>
            <UiButton animate="hover">lorem</UiButton>
            <UiButton animate="hover">ipsum</UiButton>
            <img alt="" src="https://placedog.net/400/400" />
            <img alt="" src="https://placedog.net/400/400" />
        </template>
        <template #corner>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion icons3 -->
    <!-- #region sizes -->
    <UiCard animate="hover" :heading-level="2" title="Icon sizes">
        <template #header>
            <svg class="card-icon-xs" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg class="card-icon-sm" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg class="card-icon-lg" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg class="card-icon-xl" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion sizes -->
</template>
