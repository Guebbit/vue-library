<script setup lang="ts">
import { UiPanelTimelineTree, UiPanelTimelineTreeSlot } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiPanelTimelineTree size="sm" animate="active" color="brand" locale="en" time-zone="UTC">
        <UiPanelTimelineTreeSlot date="2016-04-12T09:12">
            <b>Order placed</b>
            <br />
            We have your order.

            <template #date>
                <small>12 Apr., 9:12</small>
            </template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot date="2016-04-12T11:40">
            <b>Packed</b>
            <br />
            Ready at the warehouse.

            <template #date>
                <small>12 Apr., 11:40</small>
            </template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot current active date="2016-04-13T08:05">
            <b>On its way</b>
            <br />
            With the courier since this morning.

            <template #date>
                <small>13 Apr., 8:05</small>
            </template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot>
            <b>Delivered</b>
            <br />
            Expected tomorrow.
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion default -->
</template>
