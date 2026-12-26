<script setup lang="ts">
import { type CardBorder, UiCardChooseOption } from '@guebbit/vue-ui';

const options = [{ value: 'standard', label: 'Standard', note: 'Friday, free' }];

const sides = ['all', 'left', 'right', 'top', 'bottom'] as const;

const lines = (when: CardBorder['when']): CardBorder[] => sides.map((side) => ({ side, when }));
</script>

<template>
    <!-- #region always -->
    <div
        style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 24px;
            width: 100%;
        "
    >
        <UiCardChooseOption
            v-for="line in lines('always')"
            :key="line.side"
            :title="`Side: ${line.side}`"
            :options="options"
            :border="line"
        />
    </div>
    <!-- #endregion always -->
    <!-- #region active: active, while selected -->
    <div
        style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 24px;
            width: 100%;
        "
    >
        <UiCardChooseOption
            v-for="line in lines('active')"
            :key="line.side"
            :title="`Side: ${line.side}`"
            :options="options"
            :border="line"
            active
        />
    </div>
    <!-- #endregion active -->
    <!-- #region hover -->
    <div
        style="
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 24px;
            width: 100%;
        "
    >
        <UiCardChooseOption
            v-for="line in lines('hover')"
            :key="line.side"
            :title="`Side: ${line.side}`"
            :options="options"
            :border="line"
        />
    </div>
    <!-- #endregion hover -->
</template>
