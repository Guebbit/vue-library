<script setup lang="ts">
import { UiAnimationStatusCircle } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region list -->
    <ul style="width: 320px; margin: 0; padding: 0; list-style: none">
        <li
            style="
                display: flex;
                justify-content: space-between;
                gap: 24px;
                margin: 0;
                padding: 12px 0;
                border-top: 1px solid rgb(var(--on-surface) / 0.15);
            "
        >
            Kitchen<span><UiAnimationStatusCircle animate="always" color="brand" />Live</span>
        </li>
        <li
            style="
                display: flex;
                justify-content: space-between;
                gap: 24px;
                margin: 0;
                padding: 12px 0;
                border-top: 1px solid rgb(var(--on-surface) / 0.15);
            "
        >
            Garden<span><UiAnimationStatusCircle color="brand" />Ready</span>
        </li>
        <li
            style="
                display: flex;
                justify-content: space-between;
                gap: 24px;
                margin: 0;
                padding: 12px 0;
                border-top: 1px solid rgb(var(--on-surface) / 0.15);
            "
        >
            Garage<span><UiAnimationStatusCircle variant="outlined" color="brand" />Offline</span>
        </li>
    </ul>
    <!-- #endregion list -->
</template>
