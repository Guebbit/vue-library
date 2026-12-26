<script setup lang="ts">
import { UiPanelTimelineTree, UiPanelTimelineTreeSlot } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiPanelTimelineTree locale="en" time-zone="UTC">
        <UiPanelTimelineTreeSlot
            date="2016-04"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>

            <h2>Title of lorem ipsum</h2>
            <h5>Subtitle of lorem ipsum</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>

            <template #date>
                Apr. 2016
                <br />
                <small>The date can sit beside the item</small>
            </template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot>
            <template #icon><b>A</b></template>

            <h2>Title of lorem ipsum</h2>
            <h5>Subtitle of lorem ipsum</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>
            <time style="opacity: 0.7" class="timeline-tree-slot-date" datetime="2016-04">
                Apr. 2016
                <br />
                <small>or inside it, with your own style</small>
            </time>
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion default -->
    <!-- #region alternate -->
    <UiPanelTimelineTree alternate locale="en" time-zone="UTC">
        <UiPanelTimelineTreeSlot
            date="2016-04"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon><b>B</b></template>

            <template #item>
                <div style="text-align: end">
                    <h2>Title of lorem ipsum</h2>
                    <h5>Subtitle of lorem ipsum</h5>
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                </div>
            </template>

            <template #date>
                Apr. 2016
                <br />
                <small>The date can sit beside the item</small>
            </template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot
            date="2016-04"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon><b>C</b></template>

            <h2>Title of lorem ipsum</h2>
            <h5>Subtitle of lorem ipsum</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>

            <template #date>
                Apr. 2016
                <br />
                <small>The date can sit beside the item</small>
            </template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>

            <template #item>
                <div style="text-align: end">
                    <h2>Title of lorem ipsum</h2>
                    <h5>Subtitle of lorem ipsum</h5>
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                    <time style="opacity: 0.7" class="timeline-tree-slot-date" datetime="2016-04">
                        Apr. 2016
                        <br />
                        <small>or inside it, with your own style</small>
                    </time>
                </div>
            </template>
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion alternate -->
</template>
