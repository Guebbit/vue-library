<script setup lang="ts">
import { UiPanelStack, UiPanelStackSlab } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region loose-slab: the first does not stick -->
    <UiPanelStack>
        <UiPanelStackSlab
            loose
            overline="Before you read"
            title="This slab scrolls away"
            text="It is as long as it needs to be, so nothing hides its foot."
        />
        <UiPanelStackSlab title="This one stops" text="It waits near the top of the screen." />
        <UiPanelStackSlab title="And this one covers it" text="Only an edge stays in sight." />
    </UiPanelStack>
    <!-- #endregion loose-slab -->
    <!-- #region slab-color: one slab with a role -->
    <UiPanelStack>
        <UiPanelStackSlab title="Basic" text="One shop, one language." />
        <UiPanelStackSlab color="brand" title="Most chosen" text="Three shops, all languages." />
        <UiPanelStackSlab title="Large" text="As many as you like." />
    </UiPanelStack>
    <!-- #endregion slab-color -->
    <!-- #region no-list: blocks, and nothing sticks -->
    <UiPanelStack as="div" loose>
        <UiPanelStackSlab title="Not a step" text="Two blocks that stand on their own." />
        <UiPanelStackSlab title="Nor a list" text="A screen reader counts nothing here." />
    </UiPanelStack>
    <!-- #endregion no-list -->
    <!-- #region own-content: every slot -->
    <UiPanelStack as="ul">
        <UiPanelStackSlab>
            <template #overline>Field notes</template>
            <template #title>A drawing of <em>your own</em></template>
            <p>Each paragraph at the top of the slot looks like the text of the prop.</p>
            <p>The link below takes the colour of the slab.</p>
            <template #actions>
                <a href="#notes">Read the notes</a>
            </template>
            <template #media>
                <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    <rect width="320" height="200" fill="#12343b" />
                    <circle cx="220" cy="80" r="40" fill="#ffd166" />
                    <path d="M0 150 L90 90 L170 150 L230 110 L320 160 V200 H0 Z" fill="#2d6a6a" />
                </svg>
            </template>
        </UiPanelStackSlab>
    </UiPanelStack>
    <!-- #endregion own-content -->
</template>
