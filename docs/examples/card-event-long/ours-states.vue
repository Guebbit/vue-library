<script setup lang="ts">
import { UiButton, UiCardEventLong } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region active: selected -->
    <UiCardEventLong
        date="2030-09-03"
        locale="en"
        title="The sound of planets"
        subtitle="An evening at the observatory"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
        color="brand"
        animate="active"
        active
    >
        <p>Radio signals from ten worlds, played live under the open dome.</p>
    </UiCardEventLong>
    <!-- #endregion active -->
    <!-- #region always -->
    <UiCardEventLong
        date="2030-09-03"
        locale="en"
        title="The sound of planets"
        subtitle="An evening at the observatory"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
        color="brand"
        animate="always"
    >
        <p>Radio signals from ten worlds, played live under the open dome.</p>
    </UiCardEventLong>
    <!-- #endregion always -->
    <!-- #region disabled -->
    <UiCardEventLong
        date="2030-09-03"
        locale="en"
        title="The sound of planets"
        subtitle="An evening at the observatory"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
        color="brand"
        animate="always"
        disabled
    >
        <p>Radio signals from ten worlds, played live under the open dome.</p>
    </UiCardEventLong>
    <!-- #endregion disabled -->
    <!-- #region start: buttons at the start -->
    <UiCardEventLong
        date="2030-09-03"
        locale="en"
        title="The sound of planets"
        subtitle="An evening at the observatory"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
        animate="hover"
    >
        <p>Radio signals from ten worlds, played live under the open dome.</p>
        <template #actions>
            <UiButton size="sm" animate="hover" variant="transparent">Details</UiButton>
            <UiButton size="sm" animate="hover" color="brand">Tickets</UiButton>
        </template>
    </UiCardEventLong>
    <!-- #endregion start -->
    <!-- #region days: several days -->
    <UiCardEventLong
        date="2030-09-03"
        date-label="3 to 5 September 2030"
        locale="en"
        title="Three nights of planets"
        subtitle="3 to 5 September"
        :image="{ src: '/art/card-glow-orbit.svg', alt: '' }"
        animate="hover"
    >
        <p>Radio signals from ten worlds, played live under the open dome.</p>
    </UiCardEventLong>
    <!-- #endregion days -->
    <!-- #region date-only: date and title alone -->
    <UiCardEventLong date="2030-09-03" locale="en" title="The sound of planets" animate="hover" />
    <!-- #endregion date-only -->
</template>
