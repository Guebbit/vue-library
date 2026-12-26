<script setup lang="ts">
import { animationTrapezoidHostClass, UiAnimationTrapezoid, UiButton } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButton
        elevation="flat"
        animate="hover"
        color="brand"
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <UiAnimationTrapezoid />
        Default
    </UiButton>
    <!-- #endregion default -->
    <!-- #region long -->
    <UiButton
        elevation="flat"
        animate="hover"
        color="brand"
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <UiAnimationTrapezoid />
        A much longer label
    </UiButton>
    <!-- #endregion long -->
    <!-- #region disabled -->
    <UiButton
        elevation="flat"
        animate="hover"
        color="brand"
        disabled
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <UiAnimationTrapezoid />
        Disabled
    </UiButton>
    <!-- #endregion disabled -->
    <!-- #region outlined -->
    <UiButton
        variant="plain"
        elevation="flat"
        animate="hover"
        color="brand"
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <UiAnimationTrapezoid variant="outlined" />
        Outlined
    </UiButton>
    <!-- #endregion outlined -->
    <!-- #region echo -->
    <UiButton
        variant="plain"
        elevation="flat"
        animate="hover"
        color="brand"
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <UiAnimationTrapezoid variant="outlined" />
        <UiAnimationTrapezoid variant="outlined" :vars="{ 'active-transform-scale': 1.2 }" />
        <UiAnimationTrapezoid variant="outlined" :vars="{ 'active-transform-scale': 1.5 }" />
        <UiAnimationTrapezoid variant="outlined" :vars="{ 'active-transform-scale': 1.7 }" />
        Echo on hover
    </UiButton>
    <!-- #endregion echo -->
    <!-- #region big -->
    <UiButton
        elevation="flat"
        animate="hover"
        color="brand"
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <UiAnimationTrapezoid :vars="{ 'transform-scale': 1.2 }" />
        <UiAnimationTrapezoid
            variant="outlined"
            :vars="{
                'main-color': 'var(--on-main-color)',
                'active-main-color': 'var(--active-on-main-color, var(--on-main-color))'
            }"
        />
        Big &amp; outline
    </UiButton>
    <!-- #endregion big -->
    <!-- #region offset -->
    <UiButton
        elevation="flat"
        animate="hover"
        color="brand"
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <UiAnimationTrapezoid :vars="{ 'position-top': '20%' }" />
        <UiAnimationTrapezoid
            variant="outlined"
            :vars="{
                'main-color': 'var(--on-main-color)',
                'active-main-color': 'var(--active-on-main-color, var(--on-main-color))'
            }"
        />
        Offset
    </UiButton>
    <!-- #endregion offset -->
    <!-- #region offset-big -->
    <UiButton
        elevation="flat"
        animate="hover"
        color="brand"
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent"
    >
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <UiAnimationTrapezoid
            :vars="{ 'position-top': '30%', 'transform-scale': 1.2, 'active-transform-scale': 1.2 }"
        />
        <UiAnimationTrapezoid
            variant="outlined"
            :vars="{
                'main-color': 'var(--on-main-color)',
                'active-main-color': 'var(--active-on-main-color, var(--on-main-color))',
                'active-transform-scale': 1.2
            }"
        />
        Offset, bigger
    </UiButton>
    <!-- #endregion offset-big -->
</template>
