<script setup lang="ts">
import { ref } from 'vue';
import { UiInput, UiInputTextarea } from '@guebbit/vue-ui';

const text = ref('Azores');

const count = ref<number | null>(5);

const day = ref('2027-03-14');

const note = ref('');
</script>

<template>
    <!-- #region text -->
    <UiInput v-model="text" label="Destination" variant="outlined" animate="hover" />
    <div>
        Held destination: <output aria-label="Held destination">{{ text }}</output>
    </div>
    <!-- #endregion text -->
    <!-- #region number -->
    <UiInput v-model="count" type="number" label="Guests" variant="outlined" animate="hover" />
    <div>
        Held guests: <output aria-label="Held guests">{{ count ?? 'null' }}</output>
    </div>
    <!-- #endregion number -->
    <!-- #region date -->
    <UiInput v-model="day" type="date" label="Arrival" variant="outlined" animate="hover" />
    <div>
        Held arrival: <output aria-label="Held arrival">{{ day }}</output>
    </div>
    <!-- #endregion date -->
    <!-- #region trim -->
    <UiInput v-model.trim="text" label="Without spaces" variant="outlined" animate="hover" />
    <div>
        Held without spaces: <output aria-label="Held without spaces">"{{ text }}"</output>
    </div>
    <!-- #endregion trim -->
    <!-- #region lazy -->
    <UiInput v-model.lazy="text" label="On leaving the box" variant="outlined" animate="hover" />
    <div>
        Held on leaving: <output aria-label="Held on leaving">{{ text }}</output>
    </div>
    <!-- #endregion lazy -->
    <!-- #region textarea -->
    <UiInputTextarea
        v-model="note"
        label="Note"
        placeholder="It grows as you write"
        variant="outlined"
        animate="hover"
    />
    <div>
        Length of the note: <output aria-label="Length of the note">{{ note.length }}</output>
    </div>
    <!-- #endregion textarea -->
</template>
