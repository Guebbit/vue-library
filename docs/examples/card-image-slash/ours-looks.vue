<script setup lang="ts">
import { UiCardImageSlash } from '@guebbit/vue-ui';

const sides = ['all', 'left', 'right', 'top', 'bottom'] as const;
</script>

<template>
    <!-- #region plain -->
    <UiCardImageSlash
        variant="plain"
        animate="hover"
        title="Plain"
        :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
    >
        <p>One line of text.</p>
    </UiCardImageSlash>
    <!-- #endregion plain -->
    <!-- #region blurred -->
    <div
        style="width: 100%; padding: 50px; background: url('/art/card-fan-dune.svg') center / cover"
    >
        <UiCardImageSlash
            variant="transparent"
            blurred
            title="Blurred"
            :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
        >
            <p>One line of text.</p>
        </UiCardImageSlash>
    </div>
    <!-- #endregion blurred -->
    <!-- #region flat -->
    <UiCardImageSlash
        elevation="flat"
        title="Flat"
        :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
    >
        <p>One line of text.</p>
    </UiCardImageSlash>
    <!-- #endregion flat -->
    <!-- #region elevated -->
    <UiCardImageSlash
        elevation="elevated"
        title="Elevated"
        :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
    >
        <p>One line of text.</p>
    </UiCardImageSlash>
    <!-- #endregion elevated -->
    <!-- #region always -->
    <UiCardImageSlash
        animate="always"
        title="Always"
        :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
    >
        <p>One line of text.</p>
    </UiCardImageSlash>
    <!-- #endregion always -->
    <!-- #region active: selected -->
    <UiCardImageSlash
        animate="active"
        active
        title="Selected"
        :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
    >
        <p>One line of text.</p>
    </UiCardImageSlash>
    <!-- #endregion active -->
    <!-- #region disabled -->
    <UiCardImageSlash
        animate="hover"
        disabled
        title="Disabled"
        :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
    >
        <p>One line of text.</p>
    </UiCardImageSlash>
    <!-- #endregion disabled -->
    <!-- #region borders-always: borders, always -->
    <UiCardImageSlash
        v-for="side in sides"
        :key="side"
        animate="hover"
        :border="{ side, when: 'always' }"
        :vars="{ height: '160px', 'border-color': '17 17 17' }"
        :title="side"
        :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
    />
    <!-- #endregion borders-always -->
    <!-- #region borders-active: borders, while active -->
    <UiCardImageSlash
        v-for="side in sides"
        :key="side"
        active
        :border="{ side, when: 'active' }"
        :vars="{ height: '160px', 'border-color': '17 17 17' }"
        :title="side"
        :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
    />
    <!-- #endregion borders-active -->
    <!-- #region borders-hover: borders, on hover -->
    <UiCardImageSlash
        v-for="side in sides"
        :key="side"
        animate="hover"
        :border="{ side, when: 'hover' }"
        :vars="{ height: '160px', 'border-color': '17 17 17' }"
        :title="side"
        :image="{ src: '/art/card-fan-lake.svg', alt: '' }"
    />
    <!-- #endregion borders-hover -->
</template>
