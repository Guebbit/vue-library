<script setup lang="ts">
import { UiHighlightRollup, highlightRollupHostClass } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region doors -->
    <a
        href="#from-a-parent"
        :class="highlightRollupHostClass({ kind: 'doors', animate: 'hover' })"
        style="
            display: inline-block;
            padding: 24px;
            border: 1px dashed;
            color: inherit;
            text-decoration: none;
        "
    >
        <UiHighlightRollup
            as="span"
            kind="doors"
            style="
                display: inline-grid;
                place-content: center;
                gap: 40px;
                text-align: center;
                width: 200px;
                height: 200px;
            "
        >
            <strong>The frame</strong>
            <span>tilts the doors</span>
        </UiHighlightRollup>
    </a>
    <!-- #endregion doors -->
    <!-- #region doors-open -->
    <a
        href="#from-a-parent"
        :class="highlightRollupHostClass({ kind: 'doors', animate: 'hover', openOn: 'hover' })"
        style="
            display: inline-block;
            padding: 24px;
            border: 1px dashed;
            color: inherit;
            text-decoration: none;
        "
    >
        <UiHighlightRollup
            as="span"
            kind="doors"
            style="
                display: inline-grid;
                place-content: center;
                gap: 40px;
                text-align: center;
                width: 200px;
                height: 200px;
            "
        >
            <strong>The frame</strong>
            <span>opens the doors</span>
        </UiHighlightRollup>
    </a>
    <!-- #endregion doors-open -->
    <!-- #region mirror -->
    <a
        href="#from-a-parent"
        :class="highlightRollupHostClass({ kind: 'mirror', animate: 'hover' })"
        style="
            display: inline-block;
            box-sizing: border-box;
            max-width: 100%;
            padding: 24px;
            border: 1px dashed;
            color: inherit;
            text-decoration: none;
        "
    >
        <UiHighlightRollup
            as="span"
            kind="mirror"
            style="display: block; width: 300px; max-width: 100%; height: 200px"
        >
            <img
                src="https://placedog.net/1000/600"
                alt="A dog"
                style="display: block; width: 100%; height: 100%; object-fit: cover"
            />
        </UiHighlightRollup>
        <span style="display: block; padding-top: 12px">The frame moves the sweep</span>
    </a>
    <!-- #endregion mirror -->
</template>
