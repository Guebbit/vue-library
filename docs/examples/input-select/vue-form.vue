<script setup lang="ts">
import { ref } from 'vue';
import {
    UiButton,
    UiInputSelect,
    UiInputSelectChips,
    UiInputSelectList,
    UiInputSelectTags
} from '@guebbit/vue-ui';

const countries = [
    { value: 'it', label: 'Italy' },
    { value: 'no', label: 'Norway' },
    { value: 'pt', label: 'Portugal' }
];

const seats = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle' }
];

const extras = [
    { value: 'breakfast', label: 'Breakfast' },
    { value: 'bike', label: 'Bicycle' },
    { value: 'late', label: 'Late check-out' }
];

const country = ref<string | null>('it');

const seat = ref<string | null>(null);

const wishes = ref<string[]>(['bike']);

const guests = ref<string[]>(['Nora']);

const topics = ref<string[]>(['breakfast']);

const fixedTags = ['Nora'];

const fixedList = ['bike'];

const sent = ref('nothing yet');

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
        <UiInputSelect
            v-model="country"
            name="country"
            label="Country"
            placeholder="Choose a country"
            :options="countries"
            required
            variant="outlined"
            animate="hover"
            style="width: 17em"
        />
        <UiInputSelectList
            v-model="seat"
            name="seat"
            label="Seat"
            :options="seats"
            required
            variant="outlined"
            animate="hover"
            style="width: 17em"
        />
        <UiInputSelectList
            v-model="wishes"
            name="wish"
            label="Wishes"
            :options="extras"
            multiple
            removable
            variant="outlined"
            animate="hover"
            style="width: 17em"
        />
        <UiInputSelectTags
            v-model="guests"
            name="guest"
            label="Add a guest"
            placeholder="Add a guest"
            required
            variant="outlined"
            animate="hover"
            style="width: 17em"
        />
        <UiInputSelectChips v-model="topics" name="topic" label="Tell me about" :options="extras" />
        <div style="display: flex; gap: 12px">
            <UiButton type="reset" variant="tonal" animate="hover">Start again</UiButton>
            <UiButton type="submit" animate="hover">Book</UiButton>
        </div>
        <div>
            Held:
            <output aria-label="Held">{{
                [country, seat, wishes.join('+'), guests.join('+'), topics.join('+')]
            }}</output>
        </div>
        <div>
            Sent: <output aria-label="Sent">{{ sent }}</output>
        </div>
    </form>
    <!-- #endregion booking -->
    <!-- #region fixed: read-only, loading, disabled -->
    <form style="display: grid; gap: 16px; justify-items: start" @submit.prevent="send">
        <div
            v-for="state in ['readonly', 'loading', 'disabled']"
            :key="state"
            role="group"
            :aria-label="state"
            style="display: grid; gap: 8px; justify-items: start"
        >
            <UiInputSelect
                model-value="no"
                :name="`${state}-country`"
                label="Country"
                :options="countries"
                :[state]="true"
                variant="outlined"
                style="width: 17em"
            />
            <UiInputSelectList
                model-value="window"
                :name="`${state}-seat`"
                label="Seat"
                :options="seats"
                :[state]="true"
                variant="outlined"
                style="width: 17em"
            />
            <UiInputSelectList
                :model-value="fixedList"
                :name="`${state}-wish`"
                label="Wishes"
                :options="extras"
                multiple
                removable
                :[state]="true"
                variant="outlined"
                style="width: 17em"
            />
            <UiInputSelectTags
                :model-value="fixedTags"
                :name="`${state}-guest`"
                label="Add a guest"
                :[state]="true"
                variant="outlined"
                style="width: 17em"
            />
        </div>
        <UiButton type="submit" animate="hover">Send</UiButton>
        <div>
            Sent: <output aria-label="Sent">{{ sent }}</output>
        </div>
    </form>
    <!-- #endregion fixed -->
</template>
