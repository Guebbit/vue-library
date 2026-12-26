<script setup lang="ts">
import { UiCard, UiCardFan } from '@guebbit/vue-ui';

const pages = [
    { title: 'Home', text: 'Where you are now.', to: '/' },
    { title: 'Walks', text: 'Forty of them, by length.', to: '/walks' },
    { title: 'Huts', text: 'A bed for the night.', to: '/huts' }
];
</script>

<template>
    <!-- #region to: routes -->
    <UiCardFan :items="pages" label="Pages" />
    <!-- #endregion to -->
    <!-- #region card: routes in another card -->
    <UiCardFan :items="pages" label="Pages, as cards">
        <template #item="{ item, current, disabled }">
            <UiCard :title="item.title" :to="item.to" :current="current" :disabled="disabled">
                <p>{{ item.text }}</p>
            </UiCard>
        </template>
    </UiCardFan>
    <!-- #endregion card -->
</template>
