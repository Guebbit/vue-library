<script setup lang="ts">
import { UiDisclosureFold } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region questions -->
    <div style="display: grid; gap: 10px; width: 24em; max-width: 100%">
        <UiDisclosureFold
            label="What does it cost?"
            animate="hover"
            name="fold-questions-plain"
            open
        >
            <template #panels>
                <div><strong>Small box</strong>, for one or two: 14 a week.</div>
                <div><strong>Large box</strong>, for a family: 22 a week.</div>
                <div>The bicycle is in the price, in every street of the town.</div>
            </template>
        </UiDisclosureFold>
        <UiDisclosureFold label="How do I pay?" animate="hover" name="fold-questions-plain">
            <template #panels>
                <div>By card, once a month, for the boxes you received.</div>
                <div>Or in coins, in the tin at the shop. We trust you.</div>
            </template>
        </UiDisclosureFold>
        <UiDisclosureFold
            label="What if I am not at home?"
            animate="hover"
            name="fold-questions-plain"
        >
            <template #panels>
                <div>The box waits on the door handle, in a cloth bag.</div>
                <div>Leave the empty bag there the week after.</div>
                <div>If it rains, tell us a dry place once and we remember it.</div>
            </template>
        </UiDisclosureFold>
    </div>
    <!-- #endregion questions -->
    <!-- #region steps -->
    <UiDisclosureFold animate="hover" style="width: 22em; max-width: 100%">
        <template #label>
            <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
            >
                <path d="M4 7h16M4 12h16M4 17h10" />
            </svg>
            Sourdough at home, in four steps
        </template>

        <template #panels>
            <div>
                <strong>1. Feed.</strong> A spoon of starter, flour and water, in the evening.
            </div>
            <div>
                <strong>2. Mix.</strong> In the morning: 500 g of flour, 350 g of water, 10 g of
                salt.
            </div>
            <div>
                <strong>3. Fold.</strong> Four times, half an hour apart. Then a night in the cold.
            </div>
            <div><strong>4. Bake.</strong> In a hot pot, 25 minutes closed and 20 open.</div>
        </template>
    </UiDisclosureFold>
    <!-- #endregion steps -->
</template>
