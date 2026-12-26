<script setup lang="ts">
import { UiButtonNeon } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region xs -->
    <UiButtonNeon size="xs" animate="hover"> Extra small </UiButtonNeon>
    <!-- #endregion xs -->
    <!-- #region xl -->
    <UiButtonNeon size="xl" animate="hover"> Extra large </UiButtonNeon>
    <!-- #endregion xl -->
    <!-- #region circular -->
    <UiButtonNeon shape="circular" animate="hover"> Circular </UiButtonNeon>
    <!-- #endregion circular -->
    <!-- #region outlined -->
    <UiButtonNeon variant="outlined" animate="hover"> Outlined </UiButtonNeon>
    <!-- #endregion outlined -->
    <!-- #region plain -->
    <UiButtonNeon variant="plain" animate="hover"> Plain </UiButtonNeon>
    <!-- #endregion plain -->
    <!-- #region transparent -->
    <UiButtonNeon variant="transparent" animate="hover"> Transparent </UiButtonNeon>
    <!-- #endregion transparent -->
    <!-- #region flat -->
    <UiButtonNeon variant="outlined" elevation="flat" animate="always"> Flat </UiButtonNeon>
    <!-- #endregion flat -->
    <!-- #region elevated -->
    <UiButtonNeon elevation="elevated" animate="hover"> Elevated </UiButtonNeon>
    <!-- #endregion elevated -->
    <!-- #region icon-only -->
    <UiButtonNeon icon-only label="Favourite" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
    </UiButtonNeon>
    <!-- #endregion icon-only -->
    <!-- #region picture -->
    <UiButtonNeon animate="hover">
        <template #icon>
            <img alt="" src="/art/card-fan-peak.svg" />
        </template>
        Picture
    </UiButtonNeon>
    <!-- #endregion picture -->
    <!-- #region column -->
    <UiButtonNeon column animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 2l3 6.5 7 .9-5.2 4.8 1.4 7-6.2-3.5-6.2 3.5 1.4-7L2 9.4l7-.9z" />
            </svg>
        </template>
        Column
    </UiButtonNeon>
    <!-- #endregion column -->
    <!-- #region active -->
    <UiButtonNeon calm active animate="active"> Active </UiButtonNeon>
    <!-- #endregion active -->
    <!-- #region disabled-link -->
    <UiButtonNeon href="#" disabled animate="hover"> Disabled link </UiButtonNeon>
    <!-- #endregion disabled-link -->
</template>
