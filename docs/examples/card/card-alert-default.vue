<script setup lang="ts">
import { UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region left-icon -->
    <UiCard direction="row" animate="hover">
        <template #root>
            <div class="card-header">
                <div class="card-actions">
                    <img alt="" class="card-icon card-icon-lg" src="https://placedog.net/400/400" />
                </div>
            </div>
            <div>
                <div class="card-header">
                    <h2 class="card-title">Title of Left Icon</h2>
                </div>
                <div class="card-content">
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                </div>
            </div>
        </template>
    </UiCard>
    <!-- #endregion left-icon -->
    <!-- #region right-icon -->
    <UiCard
        direction="row-reverse"
        animate="hover"
        :heading-level="2"
        title="Title of Right (and red!) Icon"
        actions-placement="header"
        style="--main-color: 139 0 0; --on-main-color: 255 255 255"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
        <template #actions>
            <svg class="card-icon-lg" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion right-icon -->
    <!-- #region right-icon-centered -->
    <UiCard
        direction="row"
        animate="hover"
        :heading-level="2"
        title="Title of Center Right Icon"
        actions-placement="header"
        actions-align="center"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
        <template #actions>
            <svg class="card-icon-lg" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion right-icon-centered -->
    <!-- #region top-center-icon -->
    <UiCard
        animate="hover"
        :heading-level="2"
        title="Title of Top Center Icon"
        actions-placement="header"
        actions-align="center"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
        <template #actions>
            <svg class="card-icon-lg" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg style="font-size: 7em" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg class="card-icon-lg" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion top-center-icon -->
    <!-- #region bottom-right-icon -->
    <UiCard
        animate="hover"
        :heading-level="2"
        title="Title of Bottom Right Icon"
        actions-align="end"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
        <template #actions>
            <svg class="card-icon-lg" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
            <svg class="card-icon-lg" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion bottom-right-icon -->
    <!-- #region background -->
    <UiCard direction="row" overlay animate="hover">
        <template #root>
            <div class="card-header">
                <div class="card-actions card-section-center">
                    <svg class="card-icon card-icon-lg" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" />
                    </svg>
                </div>
            </div>
            <img alt="" class="card-background" src="https://placedog.net/1000/600" />
            <div class="card-content">
                <h2 class="card-title">Title of lorem ipsum</h2>
                <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
            </div>
        </template>
    </UiCard>
    <!-- #endregion background -->
    <!-- #region some-customization -->
    <UiCard
        variant="transparent"
        elevation="flat"
        animate="hover"
        :heading-level="2"
        title="Title of lorem ipsum"
        actions-placement="header"
        actions-align="center"
        :content-attrs="{ style: 'text-align: center' }"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
        <template #actions>
            <svg style="font-size: 7em" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiCard>
    <!-- #endregion some-customization -->
    <!-- #region alert-top -->
    <UiCard animate="hover" alert="top" :heading-level="2" title="Title of alert-top">
        <template #alert>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion alert-top -->
    <!-- #region alert-bottom -->
    <UiCard animate="hover" alert="bottom" :heading-level="2" title="Title of alert-bottom">
        <template #alert>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion alert-bottom -->
    <!-- #region alert-left -->
    <UiCard animate="hover" alert="left" :heading-level="2" title="Title of alert-left">
        <template #alert>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion alert-left -->
    <!-- #region alert-right -->
    <UiCard animate="hover" alert="right" :heading-level="2" title="Title of alert-right">
        <template #alert>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion alert-right -->
    <!-- #region alert-centered -->
    <UiCard
        animate="hover"
        alert="left"
        alert-centered
        :heading-level="2"
        title="Title of alert-centered"
    >
        <template #alert>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion alert-centered -->
</template>
