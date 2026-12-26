<script setup lang="ts">
import { UiCardCountdown, UiCardCountdownUnit } from '@guebbit/vue-ui';
</script>

<template>
    <div
        style="
            display: grid;
            justify-content: center;
            box-sizing: border-box;
            width: 100%;
            padding: clamp(24px, 8%, 64px) 24px;
            border-radius: 12px;
            background: #3b1746 url(/art/panel-stack-launch.svg) center / cover;
        "
    >
        <UiCardCountdown label="Launch in" style="justify-content: center">
            <UiCardCountdownUnit unit="days" :value="2" shape="rounded" animate="hover" />
            <UiCardCountdownUnit unit="hours" :value="10" shape="rounded" animate="hover" />
            <UiCardCountdownUnit unit="minutes" :value="45" shape="rounded" animate="hover" />
            <UiCardCountdownUnit unit="seconds" :value="7" shape="rounded" animate="hover" />
        </UiCardCountdown>
    </div>
</template>
