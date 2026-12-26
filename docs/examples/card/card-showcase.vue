<script setup lang="ts">
import { UiButton, UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region weather -->
    <UiCard
        shape="rounded"
        elevation="elevated"
        :vars="{
            'main-color': '13 71 161',
            'on-main-color': '255 255 255',
            'icon-color': '255 213 79',
            'divider-color': '255 255 255',
            'divider-color-opacity': 0.3,
            'divider-height': '1px'
        }"
    >
        <template #root>
            <div class="card-header">
                <h3 class="card-title">Lisbon <span class="card-subtitle">Tuesday, 16:00</span></h3>
                <div class="card-actions" style="margin-inline-start: auto">
                    <svg class="card-icon card-icon-lg" viewBox="0 0 24 24" aria-hidden="true">
                        <path
                            d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM11 1h2v4h-2zM11 19h2v4h-2zM1 11h4v2H1zM19 11h4v2h-4zM4.2 2.8l2.8 2.8-1.4 1.4-2.8-2.8zM18.4 17l2.8 2.8-1.4 1.4-2.8-2.8zM2.8 19.8L5.6 17 7 18.4l-2.8 2.8zM17 5.6l2.8-2.8 1.4 1.4L18.4 7z"
                        />
                    </svg>
                </div>
            </div>
            <div class="card-content">
                <div style="font-size: 4em; font-weight: 200; line-height: 1">27°</div>
                <p>Clear until nine, then a warm wind.</p>
            </div>
            <hr class="card-divider" />
        </template>
        <template #footer>
            <span>High 29°</span>
            <span>Low 18°</span>
            <span>Wind 14 km/h</span>
        </template>
    </UiCard>
    <!-- #endregion weather -->
    <!-- #region player -->
    <UiCard
        shape="rounded"
        direction="media-left"
        title="Slow Orbit"
        subtitle="Saffron Giant, 4:12"
        :image="{ alt: 'A ringed planet', src: '/art/card-foil-planet.svg' }"
        :vars="{
            'main-color': '38 26 66',
            'on-main-color': '255 255 255',
            'title-color': '255 171 145'
        }"
        style="--shadow-color: 103 58 183"
    >
        <div class="card-actions" style="margin-top: 16px">
            <UiButton
                shape="rounded"
                size="sm"
                style="--main-color: 255 171 145; --on-main-color: 38 26 66"
                >Play</UiButton
            >
            <UiButton variant="transparent" size="sm">Next</UiButton>
        </div>
    </UiCard>
    <!-- #endregion player -->
    <!-- #region poster -->
    <UiCard
        href="#dunes"
        overlay
        media-zoom
        animate="hover"
        :background="{ alt: '', src: '/art/panel-wall-dunes.svg' }"
        :content-attrs="{ style: 'padding-block: 5em' }"
        :vars="{
            'overlay-color': '74 20 60',
            'overlay-opacity': 0.6,
            'active-overlay-opacity': 0.35,
            'border-radius': '48px 0 48px 0'
        }"
        style="text-align: center"
    >
        <h3 class="card-title" style="letter-spacing: 0.2em; text-transform: uppercase">Dunes</h3>
        <div class="card-subtitle">Open air, from sunset</div>
    </UiCard>
    <!-- #endregion poster -->
    <!-- #region reminder -->
    <UiCard
        elevation="flat"
        :border="{ side: 'left', when: 'always' }"
        title="Water the ferns"
        :vars="{
            'main-color': '255 243 196',
            'on-main-color': '62 39 35',
            'border-color': '245 166 35',
            'border-width': '10px',
            'border-radius': '0'
        }"
    >
        <p>Two cups each, and none on the leaves.</p>
    </UiCard>
    <!-- #endregion reminder -->
</template>
