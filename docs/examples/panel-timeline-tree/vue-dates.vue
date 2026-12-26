<script setup lang="ts">
import { UiPanelTimelineTree, UiPanelTimelineTreeSlot } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region kinds: a month, a day, a clock time, a moment -->
    <UiPanelTimelineTree size="sm" lang="en" locale="en">
        <UiPanelTimelineTreeSlot date="2030-12">A month alone</UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot date="2030-12-05"
            >A day: the same in every time zone</UiPanelTimelineTreeSlot
        >
        <UiPanelTimelineTreeSlot date="2030-12-05T20:00">A clock time</UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot date="2030-12-31T23:30:00Z" time-zone="Asia/Tokyo"
            >A moment, seen from Tokyo: the next year</UiPanelTimelineTreeSlot
        >
    </UiPanelTimelineTree>
    <!-- #endregion kinds -->
    <!-- #region italian: Italian -->
    <UiPanelTimelineTree size="sm" lang="it" locale="it">
        <UiPanelTimelineTreeSlot date="2030-12">Un mese</UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot date="2030-12-05">Un giorno</UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot date="2030-12-05T20:00">Un’ora</UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion italian -->
    <!-- #region japanese: Japanese -->
    <UiPanelTimelineTree size="sm" lang="ja" locale="ja">
        <UiPanelTimelineTreeSlot date="2030-12">月</UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot date="2030-12-05">日</UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot date="2030-12-05T20:00">時刻</UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion japanese -->
    <!-- #region order: in the reader's own order -->
    <UiPanelTimelineTree size="sm" lang="ja" locale="ja">
        <UiPanelTimelineTreeSlot date="2030-12-05">
            日
            <template #date="{ year, month, day }">{{ year }}年{{ month }}{{ day }}日</template>
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion order -->
</template>
