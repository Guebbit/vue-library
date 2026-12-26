<script setup lang="ts">
import { UiDisclosure, UiDisclosureGroup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region filled -->
    <UiDisclosureGroup style="width: 24em; max-width: 100%" name="filled-plain" animate="hover">
        <UiDisclosure label="Rooms" open>
            Nine rooms, each with a window to the sea and a desk.
        </UiDisclosure>
        <UiDisclosure label="Garden">
            Lemon trees, two hammocks and a long table for twelve.
        </UiDisclosure>
        <UiDisclosure label="Workshop">
            Tools, a pump and a stand to repair your bicycle.
        </UiDisclosure>
    </UiDisclosureGroup>
    <!-- #endregion filled -->
    <!-- #region tonal -->
    <UiDisclosureGroup
        style="width: 24em; max-width: 100%"
        name="tonal-plain"
        variant="tonal"
        animate="hover"
    >
        <UiDisclosure label="Rooms" open>
            Nine rooms, each with a window to the sea and a desk.
        </UiDisclosure>
        <UiDisclosure label="Garden">
            Lemon trees, two hammocks and a long table for twelve.
        </UiDisclosure>
        <UiDisclosure label="Workshop">
            Tools, a pump and a stand to repair your bicycle.
        </UiDisclosure>
    </UiDisclosureGroup>
    <!-- #endregion tonal -->
    <!-- #region outlined -->
    <UiDisclosureGroup
        style="width: 24em; max-width: 100%"
        name="outlined-plain"
        variant="outlined"
        animate="hover"
    >
        <UiDisclosure label="Rooms" open>
            Nine rooms, each with a window to the sea and a desk.
        </UiDisclosure>
        <UiDisclosure label="Garden">
            Lemon trees, two hammocks and a long table for twelve.
        </UiDisclosure>
        <UiDisclosure label="Workshop">
            Tools, a pump and a stand to repair your bicycle.
        </UiDisclosure>
    </UiDisclosureGroup>
    <!-- #endregion outlined -->
    <!-- #region plain -->
    <UiDisclosureGroup
        style="width: 24em; max-width: 100%"
        name="plain-plain"
        variant="plain"
        animate="hover"
    >
        <UiDisclosure label="Rooms" open>
            Nine rooms, each with a window to the sea and a desk.
        </UiDisclosure>
        <UiDisclosure label="Garden">
            Lemon trees, two hammocks and a long table for twelve.
        </UiDisclosure>
        <UiDisclosure label="Workshop">
            Tools, a pump and a stand to repair your bicycle.
        </UiDisclosure>
    </UiDisclosureGroup>
    <!-- #endregion plain -->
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
        <UiDisclosure label="On a ground of your own" variant="transparent" animate="hover" open>
            It writes in the colour of the place it sits in.
        </UiDisclosure>
    </div>
    <!-- #endregion transparent -->
</template>
