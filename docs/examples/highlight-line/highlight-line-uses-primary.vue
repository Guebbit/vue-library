<script setup lang="ts">
import { UiHighlightLine } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region headline -->
    <h3 style="margin: 0; font-size: 1.6em; line-height: 1.4; text-align: center">
        Small things,
        <UiHighlightLine
            position="full"
            color="brand"
            animate="always"
            style="display: inline-block; margin-inline: 0.375em"
            >well made</UiHighlightLine
        >
    </h3>
    <!-- #endregion headline -->
    <!-- #region phrase -->
    <p style="margin: 0; font-size: 1.25em; line-height: 1.6">
        Plant the bulbs in autumn,
        <UiHighlightLine position="marker" color="brand" animate="always"
            >twice as deep as they are tall,</UiHighlightLine
        >
        and wait for spring.
    </p>
    <!-- #endregion phrase -->
    <!-- #region menu -->
    <nav
        aria-label="Example"
        style="
            display: flex;
            flex-wrap: wrap;
            gap: 1.5em;
            justify-content: center;
            font-size: 1.25em;
        "
    >
        <UiHighlightLine
            href="#use"
            position="bottom"
            from="start"
            color="brand"
            animate="always"
            current
            style="color: inherit; text-decoration: none"
            >Works</UiHighlightLine
        >
        <UiHighlightLine
            href="#use"
            position="bottom"
            from="start"
            color="brand"
            animate="hover"
            style="color: inherit; text-decoration: none"
            >Shop</UiHighlightLine
        >
        <UiHighlightLine
            href="#use"
            position="bottom"
            from="start"
            color="brand"
            animate="hover"
            style="color: inherit; text-decoration: none"
            >Visit</UiHighlightLine
        >
    </nav>
    <!-- #endregion menu -->
    <!-- #region old-price -->
    <p style="margin: 0; font-size: 1.75em">
        <UiHighlightLine
            as="s"
            position="middle"
            color="brand"
            animate="always"
            style="text-decoration: none"
            >48 €</UiHighlightLine
        >
        {{ ' ' }}<b>36 €</b>
    </p>
    <!-- #endregion old-price -->
</template>
