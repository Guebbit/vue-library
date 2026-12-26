<script setup lang="ts">
import { UiDisclosure, UiDisclosureGroup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region accordion -->
    <UiDisclosureGroup
        style="width: 24em; max-width: 100%"
        name="trip-plain"
        :animate="['hover', 'active']"
    >
        <UiDisclosure label="Day 1 · The harbour" open>
            We meet at the fish market at nine and walk along the old wall to the lighthouse.
        </UiDisclosure>
        <UiDisclosure label="Day 2 · The island">
            The first boat, then by bicycle around the salt lake. Lunch is in the baskets.
        </UiDisclosure>
        <UiDisclosure label="Day 3 · The hills">
            A slow climb through the vineyards, and a long table at the top.
        </UiDisclosure>
    </UiDisclosureGroup>
    <!-- #endregion accordion -->
    <!-- #region questions -->
    <UiDisclosureGroup
        style="width: 24em; max-width: 100%"
        multiple
        variant="plain"
        sign="plus"
        animate="hover"
    >
        <UiDisclosure label="Can I change the dates after I have paid?">
            Yes, up to seven days before you arrive, and it costs nothing.
        </UiDisclosure>
        <UiDisclosure label="Is there a place for children to play?" open>
            <p>A sand pit, a tree house and a shallow pool, all seen from the terrace.</p>
            <p><a href="#rules">The rules of the pool</a></p>
        </UiDisclosure>
        <UiDisclosure label="What happens when it rains?">
            The library has a fire, forty board games and a very old piano.
        </UiDisclosure>
    </UiDisclosureGroup>
    <!-- #endregion questions -->
    <!-- #region levels -->
    <UiDisclosure
        label="Filters"
        style="width: 24em; max-width: 100%"
        variant="tonal"
        animate="hover"
        open
    >
        <UiDisclosureGroup name="filter-plain" variant="plain" animate="hover">
            <UiDisclosure label="Price" open>
                <label><input type="checkbox" checked /> Under 80</label><br />
                <label><input type="checkbox" /> 80 to 150</label>
            </UiDisclosure>
            <UiDisclosure label="Distance from the sea">
                <label><input type="checkbox" /> On the beach</label><br />
                <label><input type="checkbox" /> A short walk</label>
            </UiDisclosure>
        </UiDisclosureGroup>
    </UiDisclosure>
    <!-- #endregion levels -->
</template>
