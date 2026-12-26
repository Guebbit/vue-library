<script setup lang="ts">
import { UiButton, UiDialog } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region start -->
    <UiButton animate="hover" commandfor="dialog-start-plain" command="show-modal">Menu</UiButton>
    <UiDialog
        id="dialog-start-plain"
        title="Menu"
        closedby="any"
        placement="start"
        size="sm"
        content-as="nav"
        :content-attrs="{
            'aria-label': 'Main',
            style: { display: 'grid', gap: '4px', alignContent: 'start' }
        }"
    >
        <UiButton
            href="#"
            variant="tonal"
            animate="hover"
            current
            style="justify-content: flex-start"
            >Today</UiButton
        >
        <UiButton href="#" variant="transparent" animate="hover" style="justify-content: flex-start"
            >Classes</UiButton
        >
        <UiButton href="#" variant="transparent" animate="hover" style="justify-content: flex-start"
            >Teachers</UiButton
        >
        <UiButton href="#" variant="transparent" animate="hover" style="justify-content: flex-start"
            >Prices</UiButton
        >
        <UiButton href="#" variant="transparent" animate="hover" style="justify-content: flex-start"
            >Find us</UiButton
        >
        <template #actions>
            <UiButton href="#" variant="tonal" animate="hover" style="flex: 1">Sign in</UiButton>
        </template>
    </UiDialog>
    <!-- #endregion start -->
    <!-- #region end -->
    <UiButton variant="tonal" animate="hover" commandfor="dialog-end-plain" command="show-modal"
        >Basket (2)</UiButton
    >
    <UiDialog id="dialog-end-plain" title="Your basket" closedby="any" placement="end">
        <p style="display: flex; gap: 16px; justify-content: space-between">
            <span><strong>Olive oil, 1 l</strong><br />Cold pressed, this year's</span>{{ ' '
            }}<span>18,00</span>
        </p>
        <p style="display: flex; gap: 16px; justify-content: space-between">
            <span><strong>Honey, 500 g</strong><br />Chestnut, from the hill</span>{{ ' '
            }}<span>9,50</span>
        </p>
        <p style="display: flex; gap: 16px; justify-content: space-between">
            <span>Delivery by Thursday</span>{{ ' ' }}<span>4,00</span>
        </p>
        <template #actions>
            <strong style="margin-inline-end: auto">Total 31,50</strong>
            <UiButton animate="hover">Pay</UiButton>
        </template>
    </UiDialog>
    <!-- #endregion end -->
    <!-- #region bottom -->
    <UiButton variant="tonal" animate="hover" commandfor="dialog-bottom-plain" command="show-modal"
        >Share</UiButton
    >
    <UiDialog
        id="dialog-bottom-plain"
        title="Share this recipe"
        closedby="any"
        placement="bottom"
        form-scope="actions"
    >
        <p>Bread with walnuts and figs, for six.</p>
        <template #actions>
            <UiButton type="submit" variant="tonal" animate="hover">Copy the link</UiButton>
            <UiButton type="submit" variant="tonal" animate="hover">Print</UiButton>
            <UiButton type="submit" animate="hover">Send by mail</UiButton>
        </template>
    </UiDialog>
    <!-- #endregion bottom -->
    <!-- #region open-end -->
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
        <UiDialog title="Filters" non-modal open placement="end" size="sm">
            <p>Open now<br />Within 2 km<br />With a garden</p>
            <template #actions>
                <UiButton animate="hover" style="flex: 1">Show 14 places</UiButton>
            </template>
        </UiDialog>
    </div>
    <!-- #endregion open-end -->
    <!-- #region open-bottom -->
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
        <UiDialog title="Add to the home screen" non-modal open placement="bottom">
            <p>The timetable opens in one tap, also without a network.</p>
            <template #actions>
                <UiButton variant="tonal" animate="hover">Later</UiButton>
                <UiButton animate="hover">Add</UiButton>
            </template>
        </UiDialog>
    </div>
    <!-- #endregion open-bottom -->
</template>
