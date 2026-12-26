<script setup lang="ts">
import { UiButton, UiCard } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiCard variant="outlined" animate="hover" :heading-level="2" title="Title of Outlined">
        <h5 class="card-subtitle">Subtitle of Outlined</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion outlined -->
    <!-- #region flat -->
    <UiCard elevation="flat" animate="hover" :heading-level="2" title="Title of Flat">
        <h5 class="card-subtitle">Subtitle of Flat</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion flat -->
    <!-- #region plain -->
    <UiCard variant="plain" animate="hover" :heading-level="2" title="Title of Plain">
        <h5 class="card-subtitle">Subtitle of Plain</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion plain -->
    <!-- #region plain-flat -->
    <UiCard
        variant="plain"
        elevation="flat"
        animate="hover"
        :heading-level="2"
        title="Title of Plain and Flat"
    >
        <h5 class="card-subtitle">Subtitle of Plain and Flat</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion plain-flat -->
    <!-- #region elevated -->
    <UiCard elevation="elevated" animate="hover" :heading-level="2" title="Title of Elevated">
        <h5 class="card-subtitle">Subtitle of Elevated</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion elevated -->
    <!-- #region rounded -->
    <UiCard shape="rounded" animate="hover" :heading-level="2" title="Title of Rounded">
        <h5 class="card-subtitle">Subtitle of Rounded</h5>
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion rounded -->
    <!-- #region blurred -->
    <div
        style="
            box-sizing: border-box;
            padding: 50px;
            background-image: url(https://placedog.net/500/500);
        "
    >
        <UiCard
            variant="transparent"
            blurred
            animate="hover"
            :heading-level="2"
            title="Title of Blurred"
        >
            <h5 class="card-subtitle">Subtitle of Blurred</h5>
            <p>
                lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit
                dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum
                sit dolor
            </p>
        </UiCard>
    </div>
    <!-- #endregion blurred -->
    <!-- #region monoline -->
    <UiCard animate="hover" :heading-level="2" title="Title only" />
    <!-- #endregion monoline -->
    <!-- #region overlay -->
    <UiCard
        overlay
        title-placement="header"
        title="Lorem Ipsum"
        :background="{ alt: '', src: 'https://placedog.net/600/600' }"
        :content-attrs="{ style: 'width: 40%; min-width: min(300px, 100%)' }"
    >
        <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt
        </p>
        <template #actions>
            <UiButton size="sm" animate="hover"> 1000 € </UiButton>
        </template>
    </UiCard>
    <!-- #endregion overlay -->
    <!-- #region disabled -->
    <UiCard animate="hover" disabled :heading-level="2" title="Title of Disabled">
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion disabled -->
    <!-- #region push-down -->
    <UiCard animate="hover" push-down :heading-level="2" title="Title of Push-down">
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion push-down -->
    <!-- #region link -->
    <UiCard href="#" animate="hover" :heading-level="2" title="A card that is a link">
        <p>
            lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor lorem ipsum sit dolor
        </p>
    </UiCard>
    <!-- #endregion link -->
</template>
