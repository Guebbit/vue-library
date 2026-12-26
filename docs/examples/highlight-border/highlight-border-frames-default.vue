<script setup lang="ts">
import { UiHighlightBorder } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region picture -->
    <UiHighlightBorder href="#use" reveal animate="hover" :vars="{ size: '10px', padding: '0' }">
        <img
            src="/art/card-fan-lake.svg"
            alt="A sailing boat on a lake"
            width="260"
            height="195"
            style="display: block"
        />
    </UiHighlightBorder>
    <!-- #endregion picture -->
    <!-- #region title -->
    <UiHighlightBorder
        as="h3"
        :reverse="['bottom', 'left']"
        animate="always"
        :vars="{ size: '4px', padding: '0.75em 1em' }"
        style="margin: 0; font-size: 1.5em"
    >
        Open studio
    </UiHighlightBorder>
    <!-- #endregion title -->
    <!-- #region menu -->
    <nav aria-label="Example" style="display: flex; flex-wrap: wrap; justify-content: center">
        <UiHighlightBorder
            href="#use"
            lines="bottom"
            animate="always"
            current
            :vars="{ padding: '0.75em' }"
            >Works</UiHighlightBorder
        >
        <UiHighlightBorder href="#use" lines="bottom" animate="hover" :vars="{ padding: '0.75em' }"
            >Shop</UiHighlightBorder
        >
        <UiHighlightBorder href="#use" lines="bottom" animate="hover" :vars="{ padding: '0.75em' }"
            >Visit</UiHighlightBorder
        >
    </nav>
    <!-- #endregion menu -->
</template>
