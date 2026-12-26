<script setup lang="ts">
import {
    type ComponentPublicInstance,
    onMounted,
    onUnmounted,
    reactive,
    useTemplateRef
} from 'vue';
import { UiPanelBento, UiPanelBentoScene, UiPanelBentoTile } from '@guebbit/vue-ui';

const tiles = [
    { kind: 'line', overline: 'Reports', title: 'The whole week in one look' },
    { kind: 'orbit', overline: 'Sync', title: 'Always in step' },
    { kind: 'chat', overline: 'Messages', title: 'Answers stay in the thread' }
] as const;

const inView = reactive(tiles.map(() => false));

const grid = useTemplateRef<ComponentPublicInstance>('grid');

let observer: IntersectionObserver | undefined;

onMounted(() => {
    const elements = [...((grid.value?.$el as HTMLElement | undefined)?.children ?? [])];
    observer = new IntersectionObserver(
        (entries) => {
            for (const { target, isIntersecting } of entries)
                inView[elements.indexOf(target)] = isIntersecting;
        },
        { threshold: 0.6 }
    );
    for (const element of elements) observer.observe(element);
});

onUnmounted(() => observer?.disconnect());
</script>

<template>
    <UiPanelBento ref="grid">
        <UiPanelBentoTile
            v-for="(tile, index) in tiles"
            :key="tile.kind"
            :overline="tile.overline"
            :title="tile.title"
            :animate="inView[index] ? 'always' : undefined"
        >
            <template #media><UiPanelBentoScene :kind="tile.kind" /></template>
        </UiPanelBentoTile>
    </UiPanelBento>
</template>
