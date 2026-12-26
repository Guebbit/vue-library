<script setup lang="ts">
import { UiAnimationMapPinPulse } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region map -->
    <div
        style="
            position: relative;
            overflow: hidden;
            width: 100%;
            height: 320px;
            border-radius: 12px;
            background: url('/art/animation-map-pin-pulse-map.svg') center / cover;
            --surface: 255 255 255;
            --on-surface: 32 33 39;
        "
    >
        <UiAnimationMapPinPulse
            animate="active"
            color="brand"
            style="position: absolute; top: 22%; left: 14%"
        />
        <UiAnimationMapPinPulse
            animate="active"
            active
            color="brand"
            style="position: absolute; top: 42%; left: 46%"
        />
        <UiAnimationMapPinPulse
            animate="active"
            color="brand"
            style="position: absolute; top: 58%; left: 80%"
        />
        <strong
            style="
                position: absolute;
                top: calc(42% + 72px);
                left: calc(46% + 32px);
                translate: -50%;
                padding: 4px 12px;
                border-radius: 8px;
                background: rgb(var(--surface));
                color: rgb(var(--on-surface));
                font-size: 14px;
                white-space: nowrap;
            "
            >Botanical garden</strong
        >
    </div>
    <!-- #endregion map -->
</template>
