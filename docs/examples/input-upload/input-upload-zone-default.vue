<script setup lang="ts">
import { ref } from 'vue';
import { UiField, UiInputUploadList, UiInputUploadZone, type UploadItem } from '@guebbit/vue-ui';

const files = ref<UploadItem[]>([
    {
        id: 1,
        name: 'harbour-at-dusk-long-exposure-03.jpg',
        status: 'uploading',
        progress: 64,
        preview: '/art/input-upload-photo.svg'
    },
    { id: 2, name: 'rental-contract.pdf', size: 840_000, status: 'done' },
    {
        id: 3,
        name: 'all-raw-photos-of-the-week.zip',
        status: 'error',
        message: '48 MB is over the limit of 10 MB.'
    },
    { id: 4, name: 'poster.png', status: 'waiting', preview: '/art/input-upload-poster.svg' }
]);

const remove = (item: UploadItem): void => {
    files.value = files.value.filter(({ id }) => id !== item.id);
};

/** Your app sends the file again here. */
const retry = (item: UploadItem): void => {
    item.status = 'waiting';
};
</script>

<template>
    <!-- #region zone -->
    <UiInputUploadZone
        text="Drop the poster here, or"
        browse="browse"
        hint="PNG, JPG or PDF, up to 10 MB"
        accept=".png,.jpg,.pdf"
        variant="outlined"
        animate="hover"
        style="width: 26em"
    />
    <!-- #endregion zone -->
    <!-- #region tonal -->
    <UiInputUploadZone
        text="Add the photos of the trip"
        hint="Up to 20 pictures, 8 MB each"
        accept="image/*"
        multiple
        variant="tonal"
        shape="rounded"
        animate="hover"
        style="width: 26em"
    />
    <!-- #endregion tonal -->
    <!-- #region over -->
    <UiInputUploadZone
        text="Let go to add the file"
        hint="PNG, JPG or PDF, up to 10 MB"
        accept=".png,.jpg,.pdf"
        variant="outlined"
        over
        style="width: 26em"
    />
    <!-- #endregion over -->
    <!-- #region error -->
    <UiField
        label="Passport scan"
        error="This file has 9 MB. Choose one under 4 MB."
        style="width: 26em; max-width: 100%"
    >
        <UiInputUploadZone
            text="Drop the scan here, or"
            browse="browse"
            hint="One PDF, up to 4 MB"
            accept=".pdf"
            variant="outlined"
            animate="hover"
        />
    </UiField>
    <!-- #endregion error -->
    <!-- #region list -->
    <UiInputUploadList
        :items="files"
        style="width: 26em; max-width: 100%"
        @remove="remove"
        @retry="retry"
    />
    <!-- #endregion list -->
</template>
