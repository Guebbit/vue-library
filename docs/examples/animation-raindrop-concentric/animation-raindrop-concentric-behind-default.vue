<script setup lang="ts">
import { UiAnimationRaindropConcentric } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region mark -->
    <div
        style="
            position: relative;
            overflow: hidden;
            display: grid;
            place-items: center;
            width: 100%;
            height: 260px;
        "
    >
        <UiAnimationRaindropConcentric
            animate="always"
            :vars="{ size: '50px', duration: '5s' }"
            style="top: 50%; left: 50%"
        />
        <svg
            viewBox="0 0 24 24"
            width="72"
            height="72"
            role="img"
            aria-label="Listening"
            style="
                position: relative;
                padding: 20px;
                border-radius: 50%;
                background: rgb(var(--on-surface));
                color: rgb(var(--surface));
            "
        >
            <path
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3M5 11a7 7 0 0 0 14 0M12 18v3"
            />
        </svg>
    </div>
    <!-- #endregion mark -->
    <!-- #region corner -->
    <div
        style="
            position: relative;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            justify-content: end;
            width: 100%;
            height: 260px;
            padding: 24px;
            border-radius: 16px;
            background: rgb(12 28 48);
            color: #fff;
            --on-surface: 255 255 255;
        "
    >
        <UiAnimationRaindropConcentric
            pattern="drift"
            animate="always"
            :vars="{ size: '64px' }"
            style="top: 0; left: 100%"
        />
        <strong style="position: relative; font-size: 24px; line-height: 1.3"
            >Rain by the evening</strong
        >
        <span style="position: relative">Take the long coat.</span>
    </div>
    <!-- #endregion corner -->
</template>
