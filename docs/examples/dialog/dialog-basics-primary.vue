<script setup lang="ts">
import { UiButton, UiDialog, UiField, UiInput } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region modal -->
    <UiButton color="brand" animate="hover" commandfor="dialog-modal-brand" command="show-modal"
        >Open the dialog</UiButton
    >
    <UiDialog
        id="dialog-modal-brand"
        title="Your trip is booked"
        color="brand"
        closedby="any"
        form-scope="actions"
    >
        <p>
            Two seats on the night train to Porto, Friday at 22:40. The tickets are in your inbox.
        </p>
        <p>You can change the date for free until Thursday noon.</p>
        <template #actions>
            <UiButton type="submit" variant="tonal" animate="hover">Later</UiButton>
            <UiButton type="submit" animate="hover" autofocus>See the tickets</UiButton>
        </template>
    </UiDialog>
    <!-- #endregion modal -->
    <!-- #region confirm -->
    <UiButton
        variant="tonal"
        color="brand"
        animate="hover"
        commandfor="dialog-confirm-brand"
        command="show-modal"
        >Delete 3 photos</UiButton
    >
    <UiDialog
        id="dialog-confirm-brand"
        title="Delete 3 photos?"
        color="brand"
        size="sm"
        form-scope="actions"
        no-close
        role="alertdialog"
        aria-describedby="dialog-confirm-brand-text"
    >
        <p id="dialog-confirm-brand-text">They leave every album too. This cannot be undone.</p>
        <template #actions>
            <UiButton type="submit" variant="tonal" animate="hover" autofocus>Keep them</UiButton>
            <UiButton type="submit" animate="hover" value="delete">Delete</UiButton>
        </template>
    </UiDialog>
    <!-- #endregion confirm -->
    <!-- #region form -->
    <UiButton
        variant="tonal"
        color="brand"
        animate="hover"
        commandfor="dialog-form-brand"
        command="show-modal"
        >Add an address</UiButton
    >
    <UiDialog
        id="dialog-form-brand"
        title="New address"
        color="brand"
        form-scope="all"
        :content-attrs="{ style: { display: 'grid', gap: '16px' } }"
    >
        <UiField label="Street and number" required>
            <UiInput variant="outlined" animate="hover" autocomplete="street-address" autofocus />
        </UiField>
        <UiField label="City" required>
            <UiInput variant="outlined" animate="hover" autocomplete="address-level2" />
        </UiField>
        <template #actions>
            <UiButton variant="tonal" animate="hover" commandfor="dialog-form-brand" command="close"
                >Cancel</UiButton
            >
            <UiButton type="submit" animate="hover" value="save">Save</UiButton>
        </template>
    </UiDialog>
    <!-- #endregion form -->
    <!-- #region long -->
    <UiButton
        variant="tonal"
        color="brand"
        animate="hover"
        commandfor="dialog-long-brand"
        command="show-modal"
        >Read the house rules</UiButton
    >
    <UiDialog
        id="dialog-long-brand"
        title="House rules"
        color="brand"
        closedby="any"
        form-scope="actions"
        :content-attrs="{ tabindex: 0 }"
    >
        <p>
            <strong>Arrival.</strong> The keys wait in the box beside the green door from three in
            the afternoon. The code comes by message on the morning of your arrival.
        </p>
        <p>
            <strong>The stove.</strong> Open the small window before you light it, and keep the
            basket of wood away from the glass.
        </p>
        <p>
            <strong>Water.</strong> The house drinks from its own spring. In August the tank is
            small: a shower, not a bath.
        </p>
        <p>
            <strong>The cat.</strong> Her name is Ortica. She may come in, she may not sleep on the
            beds, and she will ask for both.
        </p>
        <p>
            <strong>Quiet.</strong> The valley carries every sound. After eleven the terrace is for
            stars and low voices.
        </p>
        <p>
            <strong>The garden.</strong> Take what is ripe: tomatoes by the wall, figs on the tree,
            herbs in the pots by the kitchen.
        </p>
        <p>
            <strong>Waste.</strong> Glass, paper and the rest go into the three bins behind the
            shed. The lorry comes on Tuesday.
        </p>
        <p>
            <strong>Leaving.</strong> By eleven. Strip the beds, close the shutters on the south
            side and put the keys back in the box.
        </p>
        <template #actions>
            <UiButton type="submit" animate="hover">Understood</UiButton>
        </template>
    </UiDialog>
    <!-- #endregion long -->
    <!-- #region open -->
    <div
        inert
        style="
            position: relative;
            contain: layout;
            overflow: hidden;
            inline-size: 100%;
            block-size: 22em;
            background: rgb(0 0 0 / 0.5);
        "
    >
        <UiDialog title="Turn on reminders?" color="brand" non-modal open size="sm">
            <p>One message the evening before each class. Nothing else.</p>
            <template #actions>
                <UiButton variant="tonal" animate="hover">Not now</UiButton>
                <UiButton animate="hover">Turn on</UiButton>
            </template>
        </UiDialog>
    </div>
    <!-- #endregion open -->
</template>
