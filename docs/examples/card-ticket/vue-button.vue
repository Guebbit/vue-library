<script setup lang="ts">
import { UiCardTicket } from '@guebbit/vue-ui';
import { ref } from 'vue';

const chosen = ref(false);
</script>

<template>
    <UiCardTicket
        as="button"
        overline="Day ticket"
        title="Botanic garden"
        figure-label="Adults"
        figure="2"
        animate="active"
        :active="chosen"
        :aria-pressed="chosen"
        @click="chosen = !chosen"
    />
    <div>
        Chosen: <output aria-label="Chosen">{{ chosen }}</output>
    </div>
</template>
