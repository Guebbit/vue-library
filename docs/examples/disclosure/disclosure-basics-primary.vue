<script setup lang="ts">
import { UiDisclosure } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region closed -->
    <UiDisclosure
        label="What is in the price?"
        style="width: 24em; max-width: 100%"
        animate="hover"
        color="brand"
    >
        Two nights, breakfast, the boat to the island and a bicycle for each guest.
    </UiDisclosure>
    <!-- #endregion closed -->
    <!-- #region open -->
    <UiDisclosure style="width: 24em; max-width: 100%" animate="hover" color="brand" open>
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
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" />
            </svg>
            When is the kitchen open?
        </template>
        <p>Breakfast from 7:00 to 10:30, dinner from 19:00 to 22:00.</p>
        <p>On Mondays we only bake bread, and you are welcome to watch.</p>
    </UiDisclosure>
    <!-- #endregion open -->
    <!-- #region plus -->
    <UiDisclosure
        label="Can I bring my dog?"
        style="width: 24em; max-width: 100%"
        sign="plus"
        animate="hover"
        color="brand"
    >
        Yes, one dog per room. Tell us when you book: we put a bowl and a blanket there.
    </UiDisclosure>
    <!-- #endregion plus -->
    <!-- #region open-colour -->
    <UiDisclosure
        label="How do I get there?"
        style="width: 24em; max-width: 100%"
        :animate="['hover', 'active']"
        color="brand"
        open
    >
        The boat leaves from pier 4 every full hour. The last one back is at 23:00.
    </UiDisclosure>
    <!-- #endregion open-colour -->
    <!-- #region disabled -->
    <UiDisclosure
        label="Winter prices"
        style="width: 24em; max-width: 100%"
        animate="hover"
        color="brand"
        disabled
    >
        From November.
    </UiDisclosure>
    <!-- #endregion disabled -->
</template>
