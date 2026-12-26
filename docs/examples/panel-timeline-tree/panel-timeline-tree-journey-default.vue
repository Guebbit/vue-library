<script setup lang="ts">
import { UiCard, UiPanelTimelineTree, UiPanelTimelineTreeSlot } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region journey -->
    <UiPanelTimelineTree
        alternate
        decoration="line"
        animate="hover"
        locale="en"
        time-zone="UTC"
        style="--image-aspect-ratio: 16 / 9"
    >
        <UiPanelTimelineTreeSlot
            date="2027-08-12T06:00"
            date-label="Day one, August 12, 2027 at 6:00 AM"
        >
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                        d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10ZM11 1h2v4h-2ZM11 19h2v4h-2ZM1 11h4v2H1ZM19 11h4v2h-4ZM3.5 5 5 3.5l2.8 2.8-1.5 1.5ZM16.2 17.7l1.5-1.5L20.5 19 19 20.5ZM16.2 6.3 19 3.5 20.5 5l-2.8 2.8ZM3.5 19l2.8-2.8 1.5 1.5L5 20.5Z"
                    />
                </svg>
            </template>

            <template #item>
                <UiCard title="First light" :image="{ src: '/art/panel-strips-dawn.svg', alt: '' }">
                    <p>We pack the tent and follow the shore.</p>
                </UiCard>
            </template>

            <template #date><b>6:00</b><br />Day one</template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot
            date="2027-08-13T11:30"
            date-label="Day two, August 13, 2027 at 11:30 AM"
        >
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M1 20 9 6l4.5 7.5L16 10l7 10Z" />
                </svg>
            </template>

            <template #item>
                <UiCard
                    title="Over the pass"
                    :image="{ src: '/art/panel-wall-peaks.svg', alt: '' }"
                >
                    <p>Snow in August, and the longest climb.</p>
                </UiCard>
            </template>

            <template #date><b>11:30</b><br />Day two</template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot
            date="2027-08-14T19:00"
            date-label="Day three, August 14, 2027 at 7:00 PM"
        >
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11 2v13H3ZM13 5l7 10h-7ZM2 17h20l-3 5H5Z" />
                </svg>
            </template>

            <template #item>
                <UiCard
                    title="The harbour"
                    :image="{ src: '/art/panel-bento-harbour.svg', alt: '' }"
                >
                    <p>A boat takes us across before dark.</p>
                </UiCard>
            </template>

            <template #date><b>19:00</b><br />Day three</template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot
            date="2027-08-15T23:40"
            date-label="Day four, August 15, 2027 at 11:40 PM"
        >
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z" />
                </svg>
            </template>

            <template #item>
                <UiCard
                    title="Northern lights"
                    :image="{ src: '/art/panel-strips-night.svg', alt: '' }"
                >
                    <p>Green over the lake until two in the morning.</p>
                </UiCard>
            </template>

            <template #date><b>23:40</b><br />Day four</template>
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion journey -->
</template>
