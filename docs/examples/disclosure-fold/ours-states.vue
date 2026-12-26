<script setup lang="ts">
import { UiDisclosureFold } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region transparent -->
    <div
        style="
            width: 24em;
            max-width: 100%;
            box-sizing: border-box;
            padding: 8px;
            border-radius: 2px;
            background: #263238;
            color: #fff;
        "
    >
        <UiDisclosureFold
            label="On a ground of your own"
            variant="transparent"
            animate="hover"
            open
        >
            <template #panels>
                <div>The folds are drawn in the colour of the text around them.</div>
                <div>The ground is yours: a colour, a picture, a card.</div>
            </template>
        </UiDisclosureFold>
    </div>
    <!-- #endregion transparent -->
    <!-- #region disabled -->
    <UiDisclosureFold
        label="Sold out until Monday"
        animate="hover"
        disabled
        style="width: 22em; max-width: 100%"
    >
        <template #panels>
            <div>Every box of this week has a home.</div>
            <div>On Monday at noon we take new names.</div>
        </template>
    </UiDisclosureFold>
    <!-- #endregion disabled -->
</template>
