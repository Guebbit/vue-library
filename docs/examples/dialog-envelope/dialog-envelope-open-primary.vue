<script setup lang="ts">
import { UiButton, UiDialogEnvelope } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region open -->
    <div
        inert
        style="
            position: relative;
            contain: layout;
            overflow: hidden;
            inline-size: 100%;
            block-size: 34em;
            background: rgb(0 0 0 / 0.5);
        "
    >
        <UiDialogEnvelope
            non-modal
            open
            title="Your table is set"
            :image="{
                src: '/art/dialog-envelope-lanterns.svg',
                alt: 'Lanterns over a long table in a garden at dusk'
            }"
            color="brand"
            :vars="{ width: '23em' }"
            ><p>
                Window seat, two chairs, Friday at half past seven. The kitchen knows about the
                walnuts.
            </p>
            <template #actions><UiButton>See the menu</UiButton></template></UiDialogEnvelope
        >
    </div>
    <!-- #endregion open -->
    <!-- #region open-confetti -->
    <div
        inert
        style="
            position: relative;
            contain: layout;
            overflow: hidden;
            inline-size: 100%;
            block-size: 34em;
            background: rgb(0 0 0 / 0.5);
        "
    >
        <UiDialogEnvelope
            non-modal
            open
            title="Ten years with us"
            confetti
            color="brand"
            :vars="{ width: '21em' }"
            ><p>Here is a day off, to spend however you like.</p>
            <template #actions><UiButton>Pick the day</UiButton></template></UiDialogEnvelope
        >
    </div>
    <!-- #endregion open-confetti -->
    <!-- #region open-airmail -->
    <div
        inert
        style="
            position: relative;
            contain: layout;
            overflow: hidden;
            inline-size: 100%;
            block-size: 34em;
            background: rgb(0 0 0 / 0.5);
        "
    >
        <UiDialogEnvelope
            non-modal
            open
            title="Post from Lisbon"
            airmail
            color="brand"
            :vars="{ width: '23em' }"
            ><p>
                The trams still sing on the hill, and the lemon tree has fruit again. Come before
                the wind does.
            </p>
            <template #actions><UiButton>Write back</UiButton></template></UiDialogEnvelope
        >
    </div>
    <!-- #endregion open-airmail -->
</template>
