<script setup lang="ts">
import { UiCardEventMinimal } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region en: English -->
    <UiCardEventMinimal lang="en" date="2030-12-02" locale="en" title="Winter fair" />
    <!-- #endregion en -->
    <!-- #region it: Italian -->
    <UiCardEventMinimal lang="it" date="2030-12-02" locale="it" title="Fiera d'inverno" />
    <!-- #endregion it -->
    <!-- #region ja: Japanese -->
    <UiCardEventMinimal lang="ja" date="2030-12-02" locale="ja" title="冬の市" />
    <!-- #endregion ja -->
    <!-- #region zone: the last evening of 2030 in UTC, in Tokyo -->
    <UiCardEventMinimal
        lang="en"
        date="2030-12-31T23:30:00Z"
        locale="en"
        time-zone="Asia/Tokyo"
        title="First light"
    />
    <!-- #endregion zone -->
    <!-- #region slot: the year in place of the weekday -->
    <UiCardEventMinimal lang="en" date="2030-12-02" locale="en" title="Winter fair">
        <template #date="{ day, monthShort, year }">
            <span>{{ day }}</span>
            <span>{{ monthShort }}</span>
            <span>{{ year }}</span>
        </template>
    </UiCardEventMinimal>
    <!-- #endregion slot -->
</template>
