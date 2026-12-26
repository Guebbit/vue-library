<script setup lang="ts">
import { UiCard, UiHighlightBelt, UiText } from '@guebbit/vue-ui';
</script>

<template>
    <UiCard
        color="brand"
        variant="outlined"
        title="Season 2026"
        subtitle="Eight boats, one coach"
        :image="{
            src: '/art/panel-bento-harbour.svg',
            alt: 'A white sail at night in the harbour'
        }"
    >
        <template #root>
            <UiHighlightBelt bend="bottom" color="brand">Harbour Rowers</UiHighlightBelt>
        </template>
        <div
            class="card-actions card-section-center"
            style="justify-content: space-around; margin-top: 24px"
        >
            <UiText column>
                <template #icon>
                    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            fill-rule="evenodd"
                            d="M7 3h10v2h4v3a4 4 0 0 1-4.2 4A5 5 0 0 1 13 14.9V18h4v3H7v-3h4v-3.1A5 5 0 0 1 7.2 12 4 4 0 0 1 3 8V5h4zm0 4H5v1a2 2 0 0 0 2 2zm10 0v3a2 2 0 0 0 2-2V7z"
                        />
                    </svg>
                </template>
                <span><b>12</b> wins</span>
            </UiText>
            <UiText column>
                <template #icon>
                    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 2h2v2h12l-3 5 3 5H7v8H5z" />
                    </svg>
                </template>
                <span><b>31</b> races</span>
            </UiText>
            <UiText column>
                <template #icon>
                    <svg class="card-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M12 2l2.9 6.6 7.1.7-5.4 4.7 1.6 7-6.2-3.7-6.2 3.7 1.6-7L2 9.3l7.1-.7z"
                        />
                    </svg>
                </template>
                <span><b>4</b> records</span>
            </UiText>
        </div>
    </UiCard>
</template>
