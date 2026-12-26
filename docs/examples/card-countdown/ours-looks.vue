<script setup lang="ts">
import { UiCardCountdownUnit } from '@guebbit/vue-ui';

const sides = ['all', 'left', 'right', 'top', 'bottom'] as const;

const moments = ['always', 'active', 'hover'] as const;
</script>

<template>
    <!-- #region blurred -->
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
        <UiCardCountdownUnit
            unit="hours"
            :value="10"
            variant="transparent"
            blurred
            animate="hover"
        />
    </div>
    <!-- #endregion blurred -->
    <!-- #region states: active, always, disabled -->
    <UiCardCountdownUnit unit="hours" :value="10" color="brand" animate="active" active />
    <UiCardCountdownUnit unit="minutes" :value="45" color="brand" animate="always" />
    <UiCardCountdownUnit unit="seconds" :value="7" color="brand" animate="hover" disabled />
    <!-- #endregion states -->
    <!-- #region borders: borders, always, while active, on hover -->
    <template v-for="when in moments" :key="when">
        <UiCardCountdownUnit
            v-for="side in sides"
            :key="side"
            unit="hours"
            :value="10"
            color="brand"
            :border="{ side, when }"
            :vars="{ 'border-color': '17 17 17' }"
            :active="when === 'active'"
        />
    </template>
    <!-- #endregion borders -->
</template>
