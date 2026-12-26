<script setup lang="ts">
import { UiCardEventLite } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region en: English -->
    <UiCardEventLite
        lang="en"
        date="2030-12-02"
        locale="en"
        title="Winter fair"
        :image="{ src: '/art/card-foil-moth.svg', alt: '' }"
    >
        <p>10:00 to 18:00</p>
    </UiCardEventLite>
    <!-- #endregion en -->
    <!-- #region it: Italian -->
    <UiCardEventLite
        lang="it"
        date="2030-12-02"
        locale="it"
        title="Fiera d'inverno"
        :image="{ src: '/art/card-foil-moth.svg', alt: '' }"
    >
        <p>Dalle 10:00 alle 18:00</p>
    </UiCardEventLite>
    <!-- #endregion it -->
    <!-- #region ja: Japanese, the month first -->
    <UiCardEventLite
        lang="ja"
        date="2030-12-02"
        locale="ja"
        title="冬の市"
        :image="{ src: '/art/card-foil-moth.svg', alt: '' }"
    >
        <template #date="{ day, monthShort, year }">
            <span class="event-date-month">{{ monthShort }}</span>
            <span class="event-date-day">{{ day }}</span>
            <span class="event-date-year">{{ year }}</span>
        </template>
        <p>10:00 – 18:00</p>
    </UiCardEventLite>
    <!-- #endregion ja -->
    <!-- #region zone: the last evening of 2030 in UTC, in Tokyo -->
    <UiCardEventLite
        lang="en"
        date="2030-12-31T23:30:00Z"
        locale="en"
        time-zone="Asia/Tokyo"
        title="First light"
        :image="{ src: '/art/card-foil-moth.svg', alt: '' }"
    >
        <p>8:30 in Tokyo</p>
    </UiCardEventLite>
    <!-- #endregion zone -->
</template>
