<script setup lang="ts">
import { UiButtonIconFocus } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiButtonIconFocus href="#" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default
            >This is a <b>Long Call</b> to Action<br />
            with a <b>Line Break</b></template
        >
    </UiButtonIconFocus>
    <UiButtonIconFocus animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Call To Action (hover)</template>
    </UiButtonIconFocus>
    <!-- #endregion default -->
    <!-- #region image -->
    <UiButtonIconFocus animate="hover">
        <template #icon>
            <img alt="" src="https://placedog.net/100/100" />
        </template>
        <template #default>Image</template>
    </UiButtonIconFocus>
    <!-- #endregion image -->
    <!-- #region small -->
    <UiButtonIconFocus size="sm" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Small</template>
    </UiButtonIconFocus>
    <!-- #endregion small -->
    <!-- #region rounded -->
    <UiButtonIconFocus shape="rounded" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Rounded</template>
    </UiButtonIconFocus>
    <!-- #endregion rounded -->
    <!-- #region plain -->
    <UiButtonIconFocus variant="plain" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Plain</template>
    </UiButtonIconFocus>
    <!-- #endregion plain -->
    <!-- #region reverse -->
    <UiButtonIconFocus icon-placement="start" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <path d="M16 4 6 12l10 8z" />
            </svg>
        </template>
        <template #default>Back</template>
    </UiButtonIconFocus>
    <UiButtonIconFocus animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <path d="m8 4 10 8-10 8z" />
            </svg>
        </template>
        <template #default>Next</template>
    </UiButtonIconFocus>
    <!-- #endregion reverse -->
    <!-- #region disabled -->
    <UiButtonIconFocus animate="hover" disabled>
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Disabled</template>
    </UiButtonIconFocus>
    <!-- #endregion disabled -->
</template>
