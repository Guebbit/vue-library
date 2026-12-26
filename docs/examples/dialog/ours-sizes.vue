<script setup lang="ts">
import { UiButton, UiDialog } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region lg -->
    <div
        inert
        style="
            position: relative;
            contain: layout;
            overflow: hidden;
            inline-size: 100%;
            block-size: 22em;
            background: rgb(0 0 0 / 0.5);
        "
    >
        <UiDialog title="The week at a glance" non-modal open size="lg">
            <p>Seven classes, two of them new. The wide box is for a table or two columns.</p>
            <template #actions>
                <UiButton animate="hover">Fine</UiButton>
            </template>
        </UiDialog>
    </div>
    <!-- #endregion lg -->
</template>
