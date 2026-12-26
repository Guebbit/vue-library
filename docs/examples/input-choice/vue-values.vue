<script setup lang="ts">
import { ref } from 'vue';
import {
    UiInputChoiceCard,
    UiInputChoiceCheckbox,
    UiInputChoiceRadio,
    UiInputChoiceRadioGroup,
    UiInputChoiceRating,
    UiInputChoiceSegmented,
    UiInputChoiceSwitch
} from '@guebbit/vue-ui';

const terms = ref(false);

const news = ref<string[]>(['offers']);

const pay = ref<'now' | 'later' | null>(null);

const seat = ref('window');

const quiet = ref(true);

const extras = ref<string[]>([]);

const guests = ref(2);

const shown = ref<string[]>(['trains']);

const stars = ref<number | null>(null);
</script>

<template>
    <!-- #region boolean -->
    <UiInputChoiceCheckbox v-model="terms" label="I accept the conditions" animate="hover" />
    <div>
        Accepted: <output aria-label="Accepted">{{ terms }}</output>
    </div>
    <!-- #endregion boolean -->
    <!-- #region list -->
    <div role="group" aria-label="Send me" style="display: grid; gap: 4px">
        <UiInputChoiceCheckbox v-model="news" value="offers" label="Offers" animate="hover" />
        <UiInputChoiceCheckbox v-model="news" value="tips" label="Travel tips" animate="hover" />
    </div>
    <div>
        News: <output aria-label="News">{{ news.join(', ') || 'none' }}</output>
    </div>
    <!-- #endregion list -->
    <!-- #region radio -->
    <div role="radiogroup" aria-label="Payment" style="display: grid; gap: 4px">
        <UiInputChoiceRadio
            v-model="pay"
            name="v-pay"
            value="now"
            label="Pay now"
            animate="hover"
        />
        <UiInputChoiceRadio
            v-model="pay"
            name="v-pay"
            value="later"
            label="Pay later"
            animate="hover"
        />
    </div>
    <div>
        Payment held: <output aria-label="Payment held">{{ pay ?? 'null' }}</output>
    </div>
    <!-- #endregion radio -->
    <!-- #region group -->
    <UiInputChoiceRadioGroup
        v-model="seat"
        label="Seat"
        :options="[
            { value: 'window', label: 'Window' },
            { value: 'aisle', label: 'Aisle' },
            { value: 'any', label: 'No wish' }
        ]"
        animate="hover"
        style="display: grid; gap: 4px"
    />
    <div>
        Seat held: <output aria-label="Seat held">{{ seat }}</output>
    </div>
    <!-- #endregion group -->
    <!-- #region switch -->
    <UiInputChoiceSwitch v-model="quiet" label="Quiet coach" animate="hover" />
    <div>
        Quiet: <output aria-label="Quiet">{{ quiet }}</output>
    </div>
    <!-- #endregion switch -->
    <!-- #region card -->
    <div role="group" aria-label="Extras" style="display: grid; gap: 8px">
        <UiInputChoiceCard v-model="extras" value="breakfast" label="Breakfast" animate="hover" />
        <UiInputChoiceCard v-model="extras" value="late" label="Late check-out" animate="hover" />
    </div>
    <div>
        Extras held:
        <output aria-label="Extras held">{{ extras.join(', ') || 'none' }}</output>
    </div>
    <!-- #endregion card -->
    <!-- #region segmented -->
    <UiInputChoiceSegmented
        v-model="guests"
        label="Guests"
        :options="[
            { value: 1, label: 'One' },
            { value: 2, label: 'Two' },
            { value: 3, label: 'Three' }
        ]"
        animate="hover"
    />
    <div>
        Guests held: <output aria-label="Guests held">{{ guests }}, a {{ typeof guests }}</output>
    </div>
    <!-- #endregion segmented -->
    <!-- #region several -->
    <UiInputChoiceSegmented
        v-model="shown"
        label="Show on the map"
        :options="[
            { value: 'trains', label: 'Trains' },
            { value: 'buses', label: 'Buses' },
            { value: 'ferries', label: 'Ferries' }
        ]"
        multiple
        animate="hover"
    />
    <div>
        Shown: <output aria-label="Shown">{{ shown.join(', ') || 'none' }}</output>
    </div>
    <!-- #endregion several -->
    <!-- #region rating -->
    <UiInputChoiceRating v-model="stars" label="Your rating" animate="hover" />
    <div>
        Stars: <output aria-label="Stars">{{ stars ?? 'null' }}</output>
    </div>
    <!-- #endregion rating -->
</template>
