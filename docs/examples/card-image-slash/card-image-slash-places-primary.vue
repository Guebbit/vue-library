<script setup lang="ts">
import { UiButton, UiCardImageSlash } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region left -->
    <UiCardImageSlash
        color="brand"
        animate="hover"
        :image="{ src: '/art/panel-strips-golden.svg', alt: '' }"
        title="Mirror Lake"
        subtitle="Two hours on foot"
    >
        <p>
            Come before sunset. The path along the shore is flat, and the last bus leaves at nine.
        </p>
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
    <!-- #endregion left -->
    <!-- #region right -->
    <UiCardImageSlash
        direction="media-right"
        color="brand"
        animate="hover"
        :image="{ src: '/art/panel-wall-coast.svg', alt: '' }"
        title="The Old Lamp"
        subtitle="Open from May to October"
    >
        <p>A hundred and twelve steps to the lamp. On clear evenings one sees both islands.</p>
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
    <!-- #endregion right -->
</template>
