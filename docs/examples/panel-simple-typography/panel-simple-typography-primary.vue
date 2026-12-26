<script setup lang="ts">
import { UiPanelSimpleTypography } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiPanelSimpleTypography color="brand" animate="hover" overline="Lorem Ipsum">
        <template #title>
            Lorem ipsum dolor sit amet, <b class="text-primary">consectetur</b> adipiscing elit
        </template>
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            <b>exercitation ullamco</b> laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat
            nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum.
        </p>
    </UiPanelSimpleTypography>
    <!-- #endregion default -->
    <!-- #region active -->
    <UiPanelSimpleTypography
        color="brand"
        animate="active"
        active
        overline="Lorem Ipsum"
        title="Lorem ipsum dolor sit amet"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    />
    <!-- #endregion active -->
    <!-- #region colors -->
    <UiPanelSimpleTypography
        color="brand"
        animate="hover"
        overline="Lorem Ipsum"
        title="Lorem ipsum dolor sit amet"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
        :vars="{
            'category-color': '216 27 96',
            'title-color': '94 114 228',
            'active-title-color': '216 27 96'
        }"
    />
    <!-- #endregion colors -->
    <!-- #region link -->
    <UiPanelSimpleTypography
        href="#"
        color="brand"
        animate="hover"
        overline="Lorem Ipsum"
        title="Lorem ipsum dolor sit amet"
        text="Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua."
    />
    <!-- #endregion link -->
</template>
