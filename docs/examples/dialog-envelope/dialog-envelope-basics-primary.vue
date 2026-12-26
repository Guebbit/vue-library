<script setup lang="ts">
import {
    UiButton,
    UiDialogEnvelope,
    UiDialogEnvelopeOpener,
    UiField,
    UiInput
} from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region invitation -->
    <UiDialogEnvelopeOpener
        seal="M"
        animate="hover"
        color="brand"
        commandfor="dialog-envelope-invitation-brand"
        command="show-modal"
        ><strong>For Nora</strong> A summer supper</UiDialogEnvelopeOpener
    >
    <UiDialogEnvelope
        id="dialog-envelope-invitation-brand"
        title="Supper under the lanterns"
        seal="M"
        :image="{
            src: '/art/dialog-envelope-lanterns.svg',
            alt: 'Lanterns over a long table in a garden at dusk'
        }"
        color="brand"
        closedby="any"
        form-scope="all"
    >
        <p>
            Dear Nora, the long table goes back into the garden on Saturday, 14 June. We light the
            lanterns at eight. Bring a cardigan and one good story.
        </p>
        <template #actions
            ><UiButton type="submit" variant="tonal" animate="hover" value="no"
                >Not this time</UiButton
            ><UiButton type="submit" animate="hover" value="yes" autofocus
                >I will be there</UiButton
            ></template
        >
    </UiDialogEnvelope>
    <!-- #endregion invitation -->
    <!-- #region prize -->
    <UiDialogEnvelopeOpener
        seal="1st"
        animate="hover"
        color="brand"
        commandfor="dialog-envelope-prize-brand"
        command="show-modal"
        ><strong>You won</strong> Open it to see what</UiDialogEnvelopeOpener
    >
    <UiDialogEnvelope
        id="dialog-envelope-prize-brand"
        title="A balloon ride for two"
        seal="1st"
        confetti
        size="sm"
        :image="{
            src: '/art/dialog-envelope-balloons.svg',
            alt: 'Three hot-air balloons over the hills'
        }"
        color="brand"
        no-close
        closedby="any"
        form-scope="all"
    >
        <p>Ticket 0417 was drawn first. Pick any clear morning before October.</p>
        <template #actions
            ><UiButton type="submit" animate="hover" autofocus>Choose a day</UiButton></template
        >
    </UiDialogEnvelope>
    <!-- #endregion prize -->
    <!-- #region newsletter -->
    <UiDialogEnvelopeOpener
        airmail
        animate="hover"
        color="brand"
        commandfor="dialog-envelope-newsletter-brand"
        command="show-modal"
        ><strong>Letters from the road</strong> One a month</UiDialogEnvelopeOpener
    >
    <UiDialogEnvelope
        id="dialog-envelope-newsletter-brand"
        title="Letters from the road"
        airmail
        color="brand"
        closedby="any"
        form-scope="all"
    >
        <p>
            One slow story a month, from a night train, a ferry or a mountain hut. No news, no
            offers.
        </p>
        <UiField label="Email" required style="margin-block-start: 16px"
            ><UiInput
                type="email"
                variant="outlined"
                animate="hover"
                autocomplete="email"
                autofocus
        /></UiField>
        <template #actions
            ><UiButton type="submit" animate="hover" value="send"
                >Send me the first</UiButton
            ></template
        >
    </UiDialogEnvelope>
    <!-- #endregion newsletter -->
</template>
