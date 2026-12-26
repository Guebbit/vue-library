<script setup lang="ts">
import { UiAnimationScrollDownMouse } from '@guebbit/vue-ui';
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
                url('/art/panel-bento-harbour.svg') center / cover;
            text-align: center;
            --surface: 0 0 0;
            --on-surface: 255 255 255;
        "
    >
        <strong style="color: #fff; font-size: 32px; line-height: 1.2">The harbour</strong>
        <UiAnimationScrollDownMouse
            href="#next-section"
            chevron
            animate="always"
            label="Scroll down"
        />
    </div>
    <!-- #endregion hero -->
</template>
