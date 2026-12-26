<script setup lang="ts">
import { UiButton, UiCardImageSlash } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiCardImageSlash
        variant="outlined"
        animate="hover"
        :image="{ src: '/art/card-diorama-city-1-sky.svg', alt: '' }"
        title="City at dusk"
        subtitle="From the last bridge"
    >
        <p>The lamps come on one street at a time.</p>
        <template #actions>
            <UiButton icon-only shape="rounded" animate="hover" label="Like">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M12 21C5 15.5 2.5 12.2 2.5 8.7A4.7 4.7 0 0 1 12 6a4.7 4.7 0 0 1 9.5 2.7C21.5 12.2 19 15.5 12 21Z"
                        />
                    </svg>
                </template>
            </UiButton>
            <UiButton icon-only shape="rounded" animate="hover" label="On the map">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M12 22S5 14.8 5 9.5a7 7 0 0 1 14 0C19 14.8 12 22 12 22Zm0-10a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z"
                            fill-rule="evenodd"
                        />
                    </svg>
                </template>
            </UiButton>
            <UiButton icon-only shape="rounded" animate="hover" label="Share">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2l5 5h-4v8h-2V7H7ZM4 12h3v7h10v-7h3v10H4Z" />
                    </svg>
                </template>
            </UiButton>
        </template>
    </UiCardImageSlash>
    <!-- #endregion outlined -->
    <!-- #region rounded -->
    <UiCardImageSlash
        shape="rounded"
        direction="media-right"
        animate="hover"
        :image="{ src: '/art/card-fan-coast.svg', alt: '' }"
        title="White beach"
        subtitle="Reached only by boat"
    >
        <p>Shade until noon, wind after three.</p>
        <template #actions>
            <UiButton icon-only shape="rounded" animate="hover" label="Like">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M12 21C5 15.5 2.5 12.2 2.5 8.7A4.7 4.7 0 0 1 12 6a4.7 4.7 0 0 1 9.5 2.7C21.5 12.2 19 15.5 12 21Z"
                        />
                    </svg>
                </template>
            </UiButton>
            <UiButton icon-only shape="rounded" animate="hover" label="On the map">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M12 22S5 14.8 5 9.5a7 7 0 0 1 14 0C19 14.8 12 22 12 22Zm0-10a2.6 2.6 0 1 0 0-5.2 2.6 2.6 0 0 0 0 5.2Z"
                            fill-rule="evenodd"
                        />
                    </svg>
                </template>
            </UiButton>
            <UiButton icon-only shape="rounded" animate="hover" label="Share">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 2l5 5h-4v8h-2V7H7ZM4 12h3v7h10v-7h3v10H4Z" />
                    </svg>
                </template>
            </UiButton>
        </template>
    </UiCardImageSlash>
    <!-- #endregion rounded -->
</template>
