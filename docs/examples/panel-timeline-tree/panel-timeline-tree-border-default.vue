<script setup lang="ts">
import { UiPanelTimelineTree, UiPanelTimelineTreeSlot } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiPanelTimelineTree decoration="border" animate="hover" locale="en" time-zone="UTC">
        <UiPanelTimelineTreeSlot
            date="2016-04"
            date-placement="start"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>

            <template #date>
                Apr. 2016
                <br />
                <small>The date can sit beside the item</small>
            </template>

            <h2>Title of lorem ipsum</h2>
            <h5>Subtitle of lorem ipsum</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot
            date="2016-04"
            date-placement="start"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon><b>A</b></template>

            <template #date>
                Apr. 2016
                <br />
                <small>The date can sit beside the item</small>
            </template>

            <h2>Title of lorem ipsum</h2>
            <h5>Subtitle of lorem ipsum</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion default -->
</template>
