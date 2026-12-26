<script setup lang="ts">
import { UiCard, UiPanelTimelineTree, UiPanelTimelineTreeSlot } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region default -->
    <UiPanelTimelineTree
        decoration="balloon"
        animate="hover"
        locale="en"
        time-zone="UTC"
        :vars="{
            'slot-color': 'rgb(var(--on-surface, 0 0 0) / 0.08)',
            'active-slot-color': 'rgb(var(--on-surface, 0 0 0) / 0.16)'
        }"
    >
        <UiPanelTimelineTreeSlot
            date="2016-04"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>

            <template #item>
                <UiCard elevation="flat" title="Title of lorem ipsum" :heading-level="2">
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
        <UiPanelTimelineTreeSlot>
            <template #icon><b>A</b></template>

            <template #item>
                <UiCard elevation="flat" title="Title of lorem ipsum" :heading-level="2">
                    <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
                    <br />
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                    <br />
                    <time style="opacity: 0.7" class="timeline-tree-slot-date" datetime="2016-04">
                        Apr. 2016
                        <br />
                        <small>or inside it, with your own style</small>
                    </time>
                </UiCard>
            </template>
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion default -->
    <!-- #region alternate -->
    <UiPanelTimelineTree
        alternate
        decoration="balloon"
        animate="hover"
        locale="en"
        time-zone="UTC"
        :vars="{
            'slot-color': 'rgb(var(--on-surface, 0 0 0) / 0.08)',
            'active-slot-color': 'rgb(var(--on-surface, 0 0 0) / 0.16)'
        }"
    >
        <UiPanelTimelineTreeSlot
            date="2016-04"
            date-label="April 2016. The date can sit beside the item"
        >
            <template #icon><b>B</b></template>

            <template #item>
                <UiCard elevation="flat" title="Title of lorem ipsum" :heading-level="2">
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
                <UiCard elevation="flat" title="Title of lorem ipsum" :heading-level="2">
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
        <UiPanelTimelineTreeSlot>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                </svg>
            </template>

            <template #item>
                <UiCard elevation="flat" title="Title of lorem ipsum" :heading-level="2">
                    <h5 class="card-subtitle">Subtitle of lorem ipsum</h5>
                    <br />
                    <p>
                        lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem
                        ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                        dolor lorem ipsum sit dolor
                    </p>
                    <br />
                    <time style="opacity: 0.7" class="timeline-tree-slot-date" datetime="2016-04">
                        Apr. 2016
                        <br />
                        <small>or inside it, with your own style</small>
                    </time>
                </UiCard>
            </template>
        </UiPanelTimelineTreeSlot>
    </UiPanelTimelineTree>
    <!-- #endregion alternate -->
</template>
