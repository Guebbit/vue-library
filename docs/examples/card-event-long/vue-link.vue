<script setup lang="ts">
import { UiCardEventLong } from '@guebbit/vue-ui';
import { ref } from 'vue';

const clicks = ref(0);
</script>

<template>
    <!-- #region href -->
    <div style="display: grid; gap: 12px; width: 100%">
        <UiCardEventLong
            date="2030-09-03"
            locale="en"
            title="The sound of planets"
            subtitle="An evening at the observatory"
            :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
            href="#planets"
            animate="hover"
            @click="clicks++"
        >
            <p>Radio signals from ten worlds, played live under the open dome.</p>
        </UiCardEventLong>
        <div>
            Clicks: <output aria-label="Clicks">{{ clicks }}</output>
        </div>
    </div>
    <!-- #endregion href -->
    <!-- #region to: a route -->
    <UiCardEventLong
        date="2030-09-03"
        locale="en"
        title="The sound of planets"
        subtitle="An evening at the observatory"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
        to="/events/planets"
        animate="hover"
    >
        <p>Radio signals from ten worlds, played live under the open dome.</p>
    </UiCardEventLong>
    <!-- #endregion to -->
    <!-- #region current: the open page -->
    <UiCardEventLong
        date="2030-09-03"
        locale="en"
        title="The sound of planets"
        subtitle="An evening at the observatory"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
        to="/events/planets"
        current
        animate="active"
    >
        <p>Radio signals from ten worlds, played live under the open dome.</p>
    </UiCardEventLong>
    <!-- #endregion current -->
    <!-- #region disabled -->
    <div style="display: grid; gap: 12px; width: 100%">
        <UiCardEventLong
            date="2030-09-03"
            locale="en"
            title="The sound of planets"
            subtitle="An evening at the observatory"
            :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
            href="#planets"
            animate="hover"
            disabled
            @click="clicks++"
        >
            <p>Radio signals from ten worlds, played live under the open dome.</p>
        </UiCardEventLong>
        <div>
            Clicks: <output aria-label="Clicks">{{ clicks }}</output>
        </div>
    </div>
    <!-- #endregion disabled -->
</template>
