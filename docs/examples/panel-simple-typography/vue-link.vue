<script setup lang="ts">
import { ref } from 'vue';
import { UiPanelSimpleTypography } from '@guebbit/vue-ui';

const visits = ref(0);
</script>

<template>
    <!-- #region to -->
    <UiPanelSimpleTypography
        to="/lighthouse"
        animate="hover"
        overline="Field notes"
        title="A quiet week"
        text="Wind, lamp oil, passing ships."
        @click="visits++"
    />
    <div>
        Visits: <output aria-label="Visits">{{ visits }}</output>
    </div>
    <!-- #endregion to -->
    <!-- #region current -->
    <UiPanelSimpleTypography
        to="/lighthouse"
        current
        animate="active"
        overline="Field notes"
        title="The page you are on"
        text="Marked for the eye and for a screen reader."
    />
    <!-- #endregion current -->
</template>
