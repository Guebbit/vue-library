<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiPopoverComic } from '@guebbit/vue-ui';

const tries = ref(0);

const isOpen = ref(false);

const knock = () => {
    tries.value += 1;
    isOpen.value = tries.value % 3 === 0;
};
</script>

<template>
    <!-- #region third: at the third press -->
    <div style="display: grid; gap: 16px; justify-items: center">
        <UiButton
            animate="hover"
            commandfor="popover-comic-third"
            command="--knock"
            :aria-expanded="isOpen"
            @click="knock"
        >
            Knock three times
        </UiButton>
        <UiPopoverComic
            id="popover-comic-third"
            v-model:open="isOpen"
            voice="shout"
            title="Come in!"
        >
            <p>The kettle is on.</p>
        </UiPopoverComic>
        <div>
            Knocks:
            <output aria-label="Knocks">{{ tries }}, {{ isOpen ? 'open' : 'closed' }}</output>
        </div>
    </div>
    <!-- #endregion third -->
</template>
