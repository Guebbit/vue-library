<script setup lang="ts">
import { UiCard, UiPanelTimelineTree, UiPanelTimelineTreeSlot } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region on-active -->
    <UiPanelTimelineTree
        decoration="line"
        animate="active"
        locale="en"
        time-zone="UTC"
        :vars="{ 'active-main-color': '255 152 0', 'active-on-main-color': '0 0 0' }"
    >
        <UiPanelTimelineTreeSlot
            date="2016-04"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon><b>A</b></template>

            <template #item>
                <UiCard title="Title of lorem ipsum" :heading-level="2">
                    <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
                    <br />
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                </UiCard>
            </template>

            <template #date>
                Apr. 2016
                <br />
                <small>The date can sit beside the item</small>
            </template>
        </UiPanelTimelineTreeSlot>
        <UiPanelTimelineTreeSlot
            active
            date="2016-04"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon><b>B</b></template>

            <template #item>
                <UiCard title="Title of lorem ipsum" :heading-level="2">
                    <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
                    <br />
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                </UiCard>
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

            <template #item>
                <UiCard title="Title of lorem ipsum" :heading-level="2">
                    <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
                    <br />
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                </UiCard>
            </template>

            <template #date>
                Apr. 2016
                <br />
                <small>The date can sit beside the item</small>
            </template>
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion on-active -->
    <!-- #region active-slot -->
    <UiPanelTimelineTree
        decoration="line"
        locale="en"
        time-zone="UTC"
        :vars="{ 'active-main-color': '255 152 0', 'active-on-main-color': '0 0 0' }"
    >
        <UiPanelTimelineTreeSlot
            animate="always"
            date="2016-04"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon><b>A</b></template>

            <template #item>
                <UiCard title="Title of lorem ipsum" :heading-level="2">
                    <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
                    <br />
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                </UiCard>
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
            <template #icon><b>B</b></template>

            <template #item>
                <UiCard title="Title of lorem ipsum" :heading-level="2">
                    <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
                    <br />
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                </UiCard>
            </template>

            <template #date>
                Apr. 2016
                <br />
                <small>The date can sit beside the item</small>
            </template>
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion active-slot -->
</template>
