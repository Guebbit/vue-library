<script setup lang="ts">
import { UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region left -->
    <UiCard
        variant="transparent"
        :border="{ side: 'left', when: 'always' }"
        animate="hover"
        :heading-level="2"
        title="Title of lorem ipsum"
    >
        <template #header> Lorem Ipsum </template>
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
        <template #footer> Lorem Ipsum </template>
    </UiCard>
    <!-- #endregion left -->
    <!-- #region full -->
    <UiCard
        variant="transparent"
        :border="{ when: 'always' }"
        animate="hover"
        :heading-level="2"
        title="Title of lorem ipsum"
    >
        <template #header> Lorem Ipsum </template>
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <template #footer> Lorem Ipsum </template>
    </UiCard>
    <!-- #endregion full -->
    <!-- #region top-bottom -->
    <UiCard
        variant="transparent"
        :border="[
            { side: 'top', when: 'always' },
            { side: 'bottom', when: 'always' }
        ]"
        animate="hover"
        :heading-level="2"
        title="Title of lorem ipsum"
    >
        <template #header> Lorem Ipsum </template>
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <template #footer> Lorem Ipsum </template>
    </UiCard>
    <!-- #endregion top-bottom -->
    <!-- #region left-right -->
    <UiCard
        variant="transparent"
        :border="[
            { side: 'left', when: 'always' },
            { side: 'right', when: 'always' }
        ]"
        animate="hover"
        :heading-level="2"
        title="Title of lorem ipsum"
    >
        <template #header> Lorem Ipsum </template>
        <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
        <template #footer> Lorem Ipsum </template>
    </UiCard>
    <!-- #endregion left-right -->
    <!-- #region on-hover: hover -->
    <UiCard
        variant="transparent"
        :border="[
            { side: 'left', when: 'hover' },
            { side: 'right', when: 'hover' }
        ]"
        animate="hover"
        :heading-level="2"
        title="Borders on hover"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion on-hover -->
    <!-- #region on-active: active -->
    <UiCard
        variant="transparent"
        :border="{ when: 'active' }"
        animate="active"
        active
        :heading-level="2"
        title="Borders on .active"
    >
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion on-active -->
</template>
