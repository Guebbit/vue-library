<script setup lang="ts">
import { UiInputUploadAvatar } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region round -->
    <UiInputUploadAvatar
        src="/art/input-upload-portrait.svg"
        label="Change your picture"
        variant="outlined"
        animate="hover"
    />
    <!-- #endregion round -->
    <!-- #region square -->
    <UiInputUploadAvatar
        src="/art/input-upload-photo.svg"
        label="Change the picture of the house"
        variant="outlined"
        shape="rounded"
        animate="hover"
        :vars="{ 'avatar-size': '6em' }"
    />
    <!-- #endregion square -->
    <!-- #region empty -->
    <UiInputUploadAvatar label="Add your picture" variant="tonal" animate="hover" />
    <!-- #endregion empty -->
    <!-- #region initials -->
    <UiInputUploadAvatar initials="ID" label="Add the picture of Inês Duarte" animate="hover" />
    <!-- #endregion initials -->
    <!-- #region over -->
    <UiInputUploadAvatar
        src="/art/input-upload-portrait.svg"
        label="Change your picture"
        variant="outlined"
        over
    />
    <!-- #endregion over -->
    <!-- #region loading -->
    <UiInputUploadAvatar
        src="/art/input-upload-portrait.svg"
        label="Change your picture"
        variant="outlined"
        loading
    />
    <!-- #endregion loading -->
    <!-- #region error -->
    <UiInputUploadAvatar
        src="/art/input-upload-photo.svg"
        label="Change your picture: the last one was too large"
        variant="outlined"
        status="error"
    />
    <!-- #endregion error -->
</template>
