<script setup lang="ts">
import { UiHighlightRollup, highlightRollupHostClass } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region fill-active -->
    <UiHighlightRollup animate="active" active>While active</UiHighlightRollup>
    <!-- #endregion fill-active -->
    <!-- #region fill-always -->
    <UiHighlightRollup animate="always">Always</UiHighlightRollup>
    <!-- #endregion fill-always -->
    <!-- #region open-active -->
    <UiHighlightRollup
        kind="doors"
        open-on="active"
        active
        style="
            display: inline-grid;
            place-content: center;
            gap: 40px;
            width: 200px;
            height: 200px;
            text-align: center;
        "
    >
        <strong>Open</strong>
        <span>while active</span>
    </UiHighlightRollup>
    <!-- #endregion open-active -->
    <!-- #region open-always -->
    <UiHighlightRollup
        kind="doors"
        open-on="always"
        style="
            display: inline-grid;
            place-content: center;
            gap: 40px;
            width: 200px;
            height: 200px;
            text-align: center;
        "
    >
        <strong>Open</strong>
        <span>always</span>
    </UiHighlightRollup>
    <!-- #endregion open-always -->
    <!-- #region parent-active -->
    <div
        :class="[
            highlightRollupHostClass({ kind: 'doors', animate: 'active' }),
            highlightRollupHostClass({ kind: 'mirror', animate: 'active' }),
            'active'
        ]"
        style="display: grid; gap: 24px; padding: 24px; border: 1px dashed"
    >
        <UiHighlightRollup
            kind="doors"
            style="
                display: inline-grid;
                place-content: center;
                gap: 40px;
                width: 200px;
                height: 200px;
                text-align: center;
            "
        >
            <strong>The frame</strong>
            <span>moves the doors</span>
        </UiHighlightRollup>
        <UiHighlightRollup kind="mirror" style="display: block; width: 200px">
            <img
                src="/art/card-fan-lake.svg"
                alt="A sailing boat on a lake"
                width="200"
                height="150"
                style="display: block; object-fit: cover"
            />
        </UiHighlightRollup>
    </div>
    <!-- #endregion parent-active -->
    <!-- #region parent-open-active -->
    <div
        :class="[
            highlightRollupHostClass({ kind: 'doors', animate: 'active', openOn: 'active' }),
            'active'
        ]"
        style="display: inline-block; padding: 24px; border: 1px dashed"
    >
        <UiHighlightRollup
            kind="doors"
            style="
                display: inline-grid;
                place-content: center;
                gap: 40px;
                width: 200px;
                height: 200px;
                text-align: center;
            "
        >
            <strong>The frame</strong>
            <span>moves the doors</span>
        </UiHighlightRollup>
    </div>
    <!-- #endregion parent-open-active -->
    <!-- #region parent-always -->
    <div
        :class="[
            highlightRollupHostClass({ kind: 'doors', animate: 'always' }),
            highlightRollupHostClass({ kind: 'mirror', animate: 'always' })
        ]"
        style="display: grid; gap: 24px; padding: 24px; border: 1px dashed"
    >
        <UiHighlightRollup
            kind="doors"
            style="
                display: inline-grid;
                place-content: center;
                gap: 40px;
                width: 200px;
                height: 200px;
                text-align: center;
            "
        >
            <strong>The frame</strong>
            <span>moves the doors</span>
        </UiHighlightRollup>
        <UiHighlightRollup kind="mirror" style="display: block; width: 200px">
            <img
                src="/art/card-fan-lake.svg"
                alt="A sailing boat on a lake"
                width="200"
                height="150"
                style="display: block; object-fit: cover"
            />
        </UiHighlightRollup>
    </div>
    <!-- #endregion parent-always -->
    <!-- #region parent-open-always -->
    <div
        :class="highlightRollupHostClass({ kind: 'doors', animate: 'always', openOn: 'always' })"
        style="display: inline-block; padding: 24px; border: 1px dashed"
    >
        <UiHighlightRollup
            kind="doors"
            style="
                display: inline-grid;
                place-content: center;
                gap: 40px;
                width: 200px;
                height: 200px;
                text-align: center;
            "
        >
            <strong>The frame</strong>
            <span>moves the doors</span>
        </UiHighlightRollup>
    </div>
    <!-- #endregion parent-open-always -->
    <!-- #region disabled -->
    <UiHighlightRollup kind="mirror" animate="hover" disabled style="display: block; width: 200px">
        <img
            src="/art/card-fan-lake.svg"
            alt="A sailing boat on a lake"
            width="200"
            height="150"
            style="display: block; object-fit: cover"
        />
    </UiHighlightRollup>
    <!-- #endregion disabled -->
</template>
