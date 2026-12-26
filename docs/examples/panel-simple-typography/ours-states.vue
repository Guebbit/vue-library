<script setup lang="ts">
import { UiPanelSimpleTypography } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region always -->
    <UiPanelSimpleTypography
        as="article"
        animate="always"
        overline="Field notes"
        :heading-level="2"
        title="Always engaged"
        :text="[
            'The line under the title does not wait for the pointer.',
            'Two texts in a list are two paragraphs.'
        ]"
    />
    <!-- #endregion always -->
</template>
