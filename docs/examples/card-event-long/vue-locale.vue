<script setup lang="ts">
import { UiCardEventLong } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region en: English -->
    <UiCardEventLong
        lang="en"
        date="2030-09-03T19:00"
        locale="en"
        title="The sound of planets"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
    >
        <p>Doors open at 18:30.</p>
    </UiCardEventLong>
    <!-- #endregion en -->
    <!-- #region it: Italian -->
    <UiCardEventLong
        lang="it"
        date="2030-09-03T19:00"
        locale="it"
        title="Il suono dei pianeti"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
    >
        <p>Porte aperte dalle 18:30.</p>
    </UiCardEventLong>
    <!-- #endregion it -->
    <!-- #region ja: Japanese -->
    <UiCardEventLong
        lang="ja"
        date="2030-09-03T19:00"
        locale="ja"
        title="惑星の音"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
    >
        <p>開場は18:30です。</p>
    </UiCardEventLong>
    <!-- #endregion ja -->
    <!-- #region time-zone: a late evening in UTC, in Rome -->
    <UiCardEventLong
        lang="en"
        date="2030-09-03T22:30:00Z"
        locale="en"
        time-zone="Europe/Rome"
        title="The sound of planets"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
    >
        <p>Half past midnight in Rome, so it is the day after.</p>
    </UiCardEventLong>
    <!-- #endregion time-zone -->
    <!-- #region slot: the hour in place of the year -->
    <UiCardEventLong
        lang="en"
        date="2030-09-03T19:00"
        locale="en"
        title="The sound of planets"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
    >
        <template #date="{ day, monthShort, hour, minute, weekdayShort }">
            <span>{{ day }}</span>
            <span>{{ monthShort }}</span>
            <span>{{ hour }}:{{ minute }}</span>
            <span>{{ weekdayShort }}</span>
        </template>
        <p>Radio signals from ten worlds, played live under the open dome.</p>
    </UiCardEventLong>
    <!-- #endregion slot -->
</template>
