<script setup lang="ts">
import { ref } from 'vue';
import { UiText } from '@guebbit/vue-ui';

const presses = ref(0);
</script>

<template>
    <!-- #region press -->
    <UiText as="button" animate="hover" @click="presses++">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21 3.5 12.5a5.4 5.4 0 0 1 8.5-6.6 5.4 5.4 0 0 1 8.5 6.6z" />
            </svg>
        </template>
        Add to favourites
    </UiText>
    <div>
        Presses: <output aria-label="Presses">{{ presses }}</output>
    </div>
    <!-- #endregion press -->
    <!-- #region disabled -->
    <UiText as="button" animate="hover" disabled @click="presses++">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21 3.5 12.5a5.4 5.4 0 0 1 8.5-6.6 5.4 5.4 0 0 1 8.5 6.6z" />
            </svg>
        </template>
        Add to favourites
    </UiText>
    <div>
        Presses: <output aria-label="Presses">{{ presses }}</output>
    </div>
    <!-- #endregion disabled -->
</template>
