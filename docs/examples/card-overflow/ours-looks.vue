<script setup lang="ts">
import { UiCardOverflow } from '@guebbit/vue-ui';

const sides = ['all', 'left', 'right', 'top', 'bottom'] as const;

const moments = ['always', 'active', 'hover'] as const;
</script>

<template>
    <!-- #region outlined -->
    <UiCardOverflow
        variant="outlined"
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <p>A thousand metres down there is no wind.</p>
    </UiCardOverflow>
    <!-- #endregion outlined -->
    <!-- #region plain -->
    <UiCardOverflow
        variant="plain"
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <p>A thousand metres down there is no wind.</p>
    </UiCardOverflow>
    <!-- #endregion plain -->
    <!-- #region flat -->
    <UiCardOverflow
        elevation="flat"
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <p>A thousand metres down there is no wind.</p>
    </UiCardOverflow>
    <!-- #endregion flat -->
    <!-- #region elevated -->
    <UiCardOverflow
        elevation="elevated"
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <p>A thousand metres down there is no wind.</p>
    </UiCardOverflow>
    <!-- #endregion elevated -->
    <!-- #region rounded -->
    <UiCardOverflow
        shape="rounded"
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <p>A thousand metres down there is no wind.</p>
    </UiCardOverflow>
    <!-- #endregion rounded -->
    <!-- #region blurred -->
    <div style="width: 100%; background: linear-gradient(135deg, #9b8cff, #6fd3f7)">
        <UiCardOverflow
            variant="transparent"
            blurred
            title="Deep Drift"
            :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
            style="margin-block: 110px"
        >
            <p>A thousand metres down there is no wind.</p>
        </UiCardOverflow>
    </div>
    <!-- #endregion blurred -->
    <!-- #region always -->
    <UiCardOverflow
        animate="always"
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <p>A thousand metres down there is no wind.</p>
    </UiCardOverflow>
    <!-- #endregion always -->
    <!-- #region active: selected -->
    <UiCardOverflow
        animate="active"
        active
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <p>A thousand metres down there is no wind.</p>
    </UiCardOverflow>
    <!-- #endregion active -->
    <!-- #region hover: on hover and keyboard focus -->
    <UiCardOverflow
        animate="hover"
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <p>A thousand metres down <a href="#hover" style="color: inherit">there is no wind</a>.</p>
    </UiCardOverflow>
    <!-- #endregion hover -->
    <!-- #region disabled -->
    <UiCardOverflow
        animate="hover"
        disabled
        title="Deep Drift"
        :image="{ src: '/art/card-overflow-jellyfish.svg', alt: '' }"
        style="margin-block: 110px"
    >
        <p>A thousand metres down there is no wind.</p>
    </UiCardOverflow>
    <!-- #endregion disabled -->
    <!-- #region borders: borders, always, while active, on hover -->
    <template v-for="when in moments" :key="when">
        <UiCardOverflow
            v-for="side in sides"
            :key="side"
            active
            :border="{ side, when }"
            :vars="{ 'border-color': '17 17 17' }"
            :title="`${side}, ${when}`"
        />
    </template>
    <!-- #endregion borders -->
</template>
