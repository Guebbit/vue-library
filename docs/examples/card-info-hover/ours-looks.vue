<script setup lang="ts">
import { UiCardInfoHover } from '@guebbit/vue-ui';

const sides = ['all', 'left', 'right', 'top', 'bottom'] as const;
</script>

<template>
    <!-- #region outlined -->
    <UiCardInfoHover variant="outlined" animate="hover" title="Sail" style="height: 220px">
        <p>Small boats, four seats.</p>
    </UiCardInfoHover>
    <!-- #endregion outlined -->
    <!-- #region blurred -->
    <div style="padding: 40px; background: url('/art/card-fan-dune.svg') center / cover">
        <UiCardInfoHover
            variant="transparent"
            blurred
            animate="hover"
            title="Climb"
            style="height: 220px"
        >
            <p>Easy paths and steep ones.</p>
        </UiCardInfoHover>
    </div>
    <!-- #endregion blurred -->
    <!-- #region elevated -->
    <UiCardInfoHover elevation="elevated" animate="hover" title="Grow" style="height: 220px">
        <p>A garden bed for a season.</p>
    </UiCardInfoHover>
    <!-- #endregion elevated -->
    <!-- #region rounded -->
    <UiCardInfoHover shape="rounded" animate="hover" title="Sail" style="height: 220px">
        <p>Small boats, four seats.</p>
    </UiCardInfoHover>
    <!-- #endregion rounded -->
    <!-- #region borders-always: borders, always -->
    <UiCardInfoHover
        v-for="side in sides"
        :key="side"
        :border="{ side, when: 'always' }"
        :vars="{ 'border-color': '17 17 17' }"
        animate="always"
        :title="side"
        style="margin-bottom: 16px"
    >
        <p>Always.</p>
    </UiCardInfoHover>
    <!-- #endregion borders-always -->
    <!-- #region borders-active: borders, while active -->
    <UiCardInfoHover
        v-for="side in sides"
        :key="side"
        :border="{ side, when: 'active' }"
        :vars="{ 'border-color': '17 17 17' }"
        animate="active"
        active
        :title="side"
        style="margin-bottom: 16px"
    >
        <p>While active.</p>
    </UiCardInfoHover>
    <!-- #endregion borders-active -->
    <!-- #region borders-hover: borders, on hover -->
    <UiCardInfoHover
        v-for="side in sides"
        :key="side"
        :border="{ side, when: 'hover' }"
        :vars="{ 'border-color': '17 17 17' }"
        animate="hover"
        :title="side"
        style="margin-bottom: 16px"
    >
        <p>On hover and focus.</p>
    </UiCardInfoHover>
    <!-- #endregion borders-hover -->
</template>
