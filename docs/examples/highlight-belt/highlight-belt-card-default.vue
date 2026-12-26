<script setup lang="ts">
import { UiCard, UiHighlightBelt } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region card -->
    <UiCard variant="outlined">
        <template #root>
            <div class="card-content">
                <p><b>Weekend pass</b></p>
            </div>
            <UiHighlightBelt bend="bottom">Best seller</UiHighlightBelt>
        </template>
        <p>Two days, every stage.</p>
    </UiCard>
    <!-- #endregion card -->
</template>
