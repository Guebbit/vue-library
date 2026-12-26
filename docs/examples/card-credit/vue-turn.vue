<script setup lang="ts">
import { ref } from 'vue';
import { UiCardCredit } from '@guebbit/vue-ui';

const isBack = ref(false);
</script>

<template>
    <div style="display: grid; gap: 16px">
        <UiCardCredit
            v-model:flipped="isBack"
            as="button"
            holder="Ada Lovelace"
            number="5200828282828210"
            expiration="10/30"
        />
        <div>
            Back: <output aria-label="Back">{{ isBack }}</output>
        </div>
    </div>
</template>
