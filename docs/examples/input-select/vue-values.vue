<script setup lang="ts">
import { ref } from 'vue';
import {
    UiInputSelect,
    UiInputSelectChips,
    UiInputSelectList,
    UiInputSelectTags
} from '@guebbit/vue-ui';

const rooms = [
    { value: 1, label: 'Atlas, 6 seats' },
    { value: 2, label: 'Birch, 10 seats' },
    { value: 3, label: 'Cedar, 4 seats' }
];

const countries = [
    { value: 'it', label: 'Italy' },
    { value: 'no', label: 'Norway' },
    { value: 'nz', label: 'New Zealand' },
    { value: 'pt', label: 'Portugal' }
];

const topics = [
    { value: 'news', label: 'News' },
    { value: 'events', label: 'Events' },
    { value: 'offers', label: 'Offers' }
];

const seats = [
    { value: 'window', label: 'Window' },
    { value: 'aisle', label: 'Aisle' },
    { value: 'any', label: 'No wish' }
];

const country = ref<string | null>(null);

const room = ref(2);

const visited = ref<string[]>(['no']);

const seat = ref<string | null>(null);

const guests = ref<string[]>([]);

const chosen = ref<string[]>(['news']);

const place = ref('aisle');
</script>

<template>
    <!-- #region select -->
    <UiInputSelect
        v-model="country"
        label="Country"
        placeholder="Choose a country"
        :options="countries"
        variant="outlined"
        animate="hover"
        style="width: 15em"
    />
    <div>
        Country held: <output aria-label="Country held">{{ country ?? 'null' }}</output>
    </div>
    <!-- #endregion select -->
    <!-- #region numbers -->
    <UiInputSelect
        v-model="room"
        label="Room"
        :options="rooms"
        variant="outlined"
        animate="hover"
        style="width: 15em"
    />
    <div>
        Room held: <output aria-label="Room held">{{ room }}, a {{ typeof room }}</output>
    </div>
    <!-- #endregion numbers -->
    <!-- #region list -->
    <UiInputSelectList
        v-model="visited"
        label="Countries"
        :options="countries"
        multiple
        removable
        variant="outlined"
        animate="hover"
        style="width: 19em"
    />
    <div>
        Countries held:
        <output aria-label="Countries held">{{ visited.join(', ') || 'none' }}</output>
    </div>
    <!-- #endregion list -->
    <!-- #region one: list of one -->
    <UiInputSelectList
        v-model="seat"
        label="Seat"
        :options="seats"
        variant="outlined"
        animate="hover"
        style="width: 15em"
    />
    <div>
        Seat held: <output aria-label="Seat held">{{ seat ?? 'null' }}</output>
    </div>
    <!-- #endregion one -->
    <!-- #region tags -->
    <UiInputSelectTags
        v-model="guests"
        label="Add a guest"
        placeholder="Add a guest"
        variant="outlined"
        animate="hover"
        style="width: 19em"
    />
    <div>
        Guests held: <output aria-label="Guests held">{{ guests.join(', ') || 'none' }}</output>
    </div>
    <!-- #endregion tags -->
    <!-- #region chips -->
    <UiInputSelectChips v-model="chosen" label="Topics" :options="topics" />
    <div>
        Topics held: <output aria-label="Topics held">{{ chosen.join(', ') || 'none' }}</output>
    </div>
    <!-- #endregion chips -->
    <!-- #region chips-one: chips for one -->
    <UiInputSelectChips v-model="place" label="Place" :options="seats" :multiple="false" />
    <div>
        Place held: <output aria-label="Place held">{{ place }}</output>
    </div>
    <!-- #endregion chips-one -->
</template>
