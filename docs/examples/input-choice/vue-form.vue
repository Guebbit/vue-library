<script setup lang="ts">
import { ref } from 'vue';
import {
    UiButton,
    UiInputChoiceCard,
    UiInputChoiceCheckbox,
    UiInputChoiceRadio,
    UiInputChoiceRadioGroup,
    UiInputChoiceRating,
    UiInputChoiceSegmented,
    UiInputChoiceSwitch
} from '@guebbit/vue-ui';

const news = ref<string[]>(['offers']);

const pay = ref('now');

const seat = ref('window');

const quiet = ref(false);

const extras = ref<string[]>([]);

const travelClass = ref('second');

const stars = ref<number | null>(3);

const sent = ref('nothing yet');

const seats = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle' }
];

const classes = [
    { value: 'second', label: 'Second' },
    { value: 'first', label: 'First' }
];

/** Shows what a server would get. */
const send = ({ currentTarget }: Event): void => {
    const data = new FormData(currentTarget as HTMLFormElement);
    sent.value = [...data]
        .map(([key, value]) => `${key}=${typeof value === 'string' ? value : value.name}`)
        .join(', ');
};
</script>

<template>
    <!-- #region booking -->
    <form style="display: grid; gap: 16px; justify-items: start" @submit.prevent="send">
        <div role="group" aria-label="Send me" style="display: grid; gap: 4px">
            <UiInputChoiceCheckbox
                v-model="news"
                name="news"
                value="offers"
                label="Offers"
                animate="hover"
            />
            <UiInputChoiceCheckbox
                v-model="news"
                name="news"
                value="tips"
                label="Travel tips"
                animate="hover"
            />
        </div>
        <div role="radiogroup" aria-label="Payment" style="display: grid; gap: 4px">
            <UiInputChoiceRadio
                v-model="pay"
                name="pay"
                value="now"
                label="Pay now"
                animate="hover"
            />
            <UiInputChoiceRadio
                v-model="pay"
                name="pay"
                value="later"
                label="Pay later"
                animate="hover"
            />
        </div>
        <UiInputChoiceRadioGroup
            v-model="seat"
            name="seat"
            label="Seat"
            :options="seats"
            animate="hover"
            style="display: grid; gap: 4px"
        />
        <UiInputChoiceSwitch v-model="quiet" name="quiet" label="Quiet coach" animate="hover" />
        <UiInputChoiceCard
            v-model="extras"
            name="extra"
            value="breakfast"
            label="Breakfast"
            note="Served from 7 to 10."
            animate="hover"
        />
        <UiInputChoiceSegmented
            v-model="travelClass"
            name="class"
            label="Class"
            :options="classes"
            animate="hover"
        />
        <UiInputChoiceRating v-model="stars" name="stars" label="Your last trip" animate="hover" />
        <div style="display: flex; gap: 12px">
            <UiButton type="reset" variant="tonal" animate="hover">Start again</UiButton>
            <UiButton type="submit" animate="hover">Book</UiButton>
        </div>
        <div>
            Held:
            <output aria-label="Held">
                {{ [news.join('+'), pay, seat, quiet, extras.join('+'), travelClass, stars] }}
            </output>
        </div>
        <div>
            Sent: <output aria-label="Sent">{{ sent }}</output>
        </div>
    </form>
    <!-- #endregion booking -->
    <!-- #region fixed: read-only and disabled -->
    <form style="display: grid; gap: 16px; justify-items: start" @submit.prevent="send">
        <div
            v-for="state in ['readonly', 'disabled']"
            :key="state"
            role="group"
            :aria-label="state"
            style="display: grid; gap: 8px; justify-items: start"
        >
            <UiInputChoiceCheckbox
                :model-value="true"
                :name="`${state}-seat`"
                label="Seat reserved"
                :[state]="true"
            />
            <UiInputChoiceRadio
                model-value="now"
                :name="`${state}-pay`"
                value="now"
                label="Paid"
                :[state]="true"
            />
            <UiInputChoiceRadioGroup
                model-value="window"
                :name="`${state}-side`"
                label="Seat"
                :options="seats"
                :[state]="true"
                style="display: grid; gap: 4px"
            />
            <UiInputChoiceSwitch
                :model-value="true"
                :name="`${state}-quiet`"
                label="Quiet coach"
                :[state]="true"
            />
            <UiInputChoiceCard
                :model-value="true"
                :name="`${state}-extra`"
                label="Breakfast"
                :[state]="true"
            />
            <UiInputChoiceSegmented
                model-value="second"
                :name="`${state}-class`"
                label="Class"
                :options="classes"
                :[state]="true"
            />
            <UiInputChoiceRating
                :model-value="3"
                :name="`${state}-stars`"
                label="Your last trip"
                :[state]="true"
            />
        </div>
        <UiButton type="submit" animate="hover">Send</UiButton>
        <div>
            Sent: <output aria-label="Sent">{{ sent }}</output>
        </div>
    </form>
    <!-- #endregion fixed -->
</template>
