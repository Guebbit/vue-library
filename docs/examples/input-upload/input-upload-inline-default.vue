<script setup lang="ts">
import { UiField, UiInputUpload } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiInputUpload label="Contract" accept=".pdf" variant="outlined" animate="hover" />
    <!-- #endregion outlined -->
    <!-- #region tonal -->
    <UiInputUpload
        label="Photos of the room"
        accept="image/*"
        multiple
        variant="tonal"
        animate="hover"
    />
    <!-- #endregion tonal -->
    <!-- #region filled -->
    <UiInputUpload label="Poster" animate="hover" />
    <!-- #endregion filled -->
    <!-- #region underlined -->
    <UiInputUpload label="Invoice" variant="underlined" animate="hover" />
    <!-- #endregion underlined -->
    <!-- #region pill-large -->
    <UiInputUpload
        label="Cover picture"
        accept="image/*"
        variant="outlined"
        shape="pill"
        size="lg"
        animate="hover"
    />
    <!-- #endregion pill-large -->
    <!-- #region small -->
    <UiInputUpload label="Signature" variant="outlined" size="sm" animate="hover" />
    <!-- #endregion small -->
    <!-- #region error -->
    <UiInputUpload label="Passport scan" variant="outlined" animate="hover" aria-invalid="true" />
    <!-- #endregion error -->
    <!-- #region success -->
    <UiInputUpload label="Proof of address" variant="tonal" status="success" animate="hover" />
    <!-- #endregion success -->
    <!-- #region loading -->
    <UiInputUpload label="Price list" variant="outlined" loading animate="hover" />
    <!-- #endregion loading -->
    <!-- #region disabled -->
    <UiInputUpload label="Old contract" variant="outlined" disabled />
    <!-- #endregion disabled -->
    <!-- #region in-field -->
    <UiField
        label="Your CV"
        hint="PDF or Word, up to 5 MB."
        required
        style="width: 22em; max-width: 100%"
    >
        <UiInputUpload accept=".pdf,.docx" variant="outlined" animate="hover" />
    </UiField>
    <!-- #endregion in-field -->
</template>
