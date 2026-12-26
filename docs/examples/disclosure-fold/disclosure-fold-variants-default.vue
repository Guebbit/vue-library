<script setup lang="ts">
import { UiDisclosureFold } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region tonal -->
    <UiDisclosureFold
        label="Saturday market"
        variant="tonal"
        animate="hover"
        open
        style="width: 22em; max-width: 100%"
    >
        <template #panels>
            <div><strong>8:00</strong> The stalls open on the square.</div>
            <div><strong>11:00</strong> Bread tasting, with butter and salt.</div>
            <div><strong>13:00</strong> What is left goes to the school kitchen.</div>
        </template>
    </UiDisclosureFold>
    <!-- #endregion tonal -->
    <!-- #region outlined -->
    <UiDisclosureFold
        label="Opening hours"
        variant="outlined"
        animate="hover"
        open
        style="width: 22em; max-width: 100%"
    >
        <template #panels>
            <div><strong>Tuesday to Friday</strong><br />6:30 to 13:00</div>
            <div><strong>Saturday</strong><br />6:30 to 16:00</div>
            <div><strong>Sunday and Monday</strong><br />The oven rests.</div>
        </template>
    </UiDisclosureFold>
    <!-- #endregion outlined -->
    <!-- #region plain -->
    <UiDisclosureFold
        label="To keep it fresh"
        variant="plain"
        animate="hover"
        open
        style="width: 22em; max-width: 100%"
    >
        <template #panels>
            <div><strong>Day one.</strong> Leave it cut side down on the board.</div>
            <div><strong>Day three.</strong> In a cloth, never in the fridge.</div>
            <div><strong>Day five.</strong> Toast it, or make a soup of it.</div>
        </template>
    </UiDisclosureFold>
    <!-- #endregion plain -->
    <!-- #region one-sheet -->
    <UiDisclosureFold
        label="Is it organic?"
        animate="hover"
        open
        style="width: 22em; max-width: 100%"
        >Flour, water, salt and time. The flour comes from the mill at the river, eleven kilometres
        away.</UiDisclosureFold
    >
    <!-- #endregion one-sheet -->
</template>
