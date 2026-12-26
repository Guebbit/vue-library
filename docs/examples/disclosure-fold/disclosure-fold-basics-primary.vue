<script setup lang="ts">
import { UiDisclosureFold } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region folded -->
    <UiDisclosureFold
        label="How does the bread get to me?"
        animate="hover"
        color="brand"
        style="width: 22em; max-width: 100%"
    >
        <template #panels>
            <div><strong>Tonight.</strong> We knead at nine and the dough rests until four.</div>
            <div>
                <strong>At dawn.</strong> Out of the oven at six, in paper, on the bicycle by half
                past.
            </div>
            <div><strong>Breakfast.</strong> At your door before eight, still warm.</div>
        </template>
    </UiDisclosureFold>
    <!-- #endregion folded -->
    <!-- #region unfolded -->
    <UiDisclosureFold
        label="What is in the box?"
        animate="hover"
        color="brand"
        open
        style="width: 22em; max-width: 100%"
    >
        <template #panels>
            <div><strong>One loaf</strong> of sourdough, a kilo, baked dark.</div>
            <div><strong>Six rolls</strong> with seeds: poppy, sesame, sunflower.</div>
            <div><strong>A jar</strong> of the jam of the month. In June it is apricot.</div>
        </template>
    </UiDisclosureFold>
    <!-- #endregion unfolded -->
    <!-- #region two-panels -->
    <UiDisclosureFold
        label="Can I stop for a week?"
        sign="plus"
        :animate="['hover', 'active']"
        color="brand"
        style="width: 22em; max-width: 100%"
    >
        <template #panels>
            <div>
                <p>Yes. Tell us before Thursday noon and the next week is free.</p>
            </div>
            <div>
                <p>
                    You can stop as many weeks as you like. <a href="#pause-brand">Stop a week</a>
                </p>
            </div>
        </template>
    </UiDisclosureFold>
    <!-- #endregion two-panels -->
</template>
