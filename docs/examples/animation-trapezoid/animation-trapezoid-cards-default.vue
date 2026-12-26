<script setup lang="ts">
import { animationTrapezoidHostClass, UiAnimationTrapezoid, UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region card -->
    <UiCard
        elevation="flat"
        animate="hover"
        title="Title of the card"
        :heading-level="2"
        :content-attrs="{ style: 'padding: 40px 32px 32px;' }"
        :class="animationTrapezoidHostClass({ animate: 'hover' })"
        style="background: transparent; --on-main-color: var(--surface, 255 255 255)"
    >
        <template #root>
            <UiAnimationTrapezoid
                :vars="{
                    perspective: '60px',
                    'active-transform-scale': 1.2,
                    'active-transform-rotate': '0deg'
                }"
            />
        </template>
        <h5 class="card-subtitle">Subtitle of the card</h5>
        <p>
            The shape sits behind the whole card and straightens when the card is hovered. A tall
            parent tilts it more: see the perspective setting below.
        </p>
    </UiCard>
    <!-- #endregion card -->
</template>
