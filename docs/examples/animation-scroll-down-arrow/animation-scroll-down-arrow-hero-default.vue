<script setup lang="ts">
import { UiAnimationScrollDownArrow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region hero -->
    <div
        style="
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            height: 380px;
            padding: 56px 24px 24px;
            border-radius: 12px;
            background:
                linear-gradient(rgb(0 0 0 / 0.35), rgb(0 0 0 / 0.35)),
                url('/art/panel-bento-dunes.svg') center / cover;
            text-align: center;
            --surface: 0 0 0;
            --on-surface: 255 255 255;
        "
    >
        <strong style="color: #fff; font-size: 32px; line-height: 1.2">Across the dunes</strong>
        <UiAnimationScrollDownArrow href="#next-section">See the route</UiAnimationScrollDownArrow>
    </div>
    <!-- #endregion hero -->
</template>
