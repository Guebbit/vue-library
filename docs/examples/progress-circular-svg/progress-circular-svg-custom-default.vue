<script setup lang="ts">
import { UiProgressCircularSvg } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region fantasy -->
    <UiProgressCircularSvg class="fantasy-color" :value="60" label="Upload" />
    <!-- #endregion fantasy -->
</template>

<style>
/*
 * A variant of your own: the ring and the disc pulse between two colours.
 * With a role they are its active and main colours, else these two.
 */
.progress-circular-svg.fantasy-color {
    --fantasy-from: var(--active-main-color, 255 152 0);
    --fantasy-to: var(--main-color, 0 188 212);
}

.progress-circular-svg.fantasy-color .progress-bar-header {
    /* The disc passes through white: a dark number stays readable on all of it. */
    color: rgb(0 0 0 / 0.87);
}

.progress-circular-svg.fantasy-color .progress-bar-header::after {
    background: linear-gradient(
        to bottom right,
        rgb(var(--fantasy-from)),
        #fff,
        rgb(var(--fantasy-to))
    );
    animation: progress-circular-svg-fantasy-glow 1s linear infinite alternate;
}

.progress-circular-svg.fantasy-color .progress-bar-body > *:first-child {
    stroke: transparent;
}

.progress-circular-svg.fantasy-color .progress-bar-body > *:last-child {
    animation: progress-circular-svg-fantasy-stroke 1s linear infinite alternate;
}

/* Without motion the ring keeps its own colour and the disc its gradient. */
@media (prefers-reduced-motion: reduce) {
    .progress-circular-svg.fantasy-color .progress-bar-header::after,
    .progress-circular-svg.fantasy-color .progress-bar-body > * {
        animation: none;
    }
}

@keyframes progress-circular-svg-fantasy-stroke {
    0% {
        stroke: rgb(var(--fantasy-from));
    }

    50% {
        stroke: #fff;
    }

    100% {
        stroke: rgb(var(--fantasy-to));
    }
}

@keyframes progress-circular-svg-fantasy-glow {
    0% {
        box-shadow: 0 0 50px rgb(var(--fantasy-from));
    }

    50% {
        box-shadow: 0 0 50px #fff;
    }

    100% {
        box-shadow: 0 0 50px rgb(var(--fantasy-to));
    }
}
</style>
