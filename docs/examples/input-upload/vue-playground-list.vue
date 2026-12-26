<script setup lang="ts">
import { ref } from 'vue';
import { UiInputUploadList, type UiInputUploadListProps } from '@guebbit/vue-ui';

defineProps<{ values: UiInputUploadListProps }>();

const pressed = ref('nothing yet');
</script>

<template>
    <UiInputUploadList
        v-bind="values"
        @remove="pressed = `remove ${$event.id}`"
        @retry="pressed = `retry ${$event.id}`"
    />
    <div>
        Pressed: <output aria-label="Pressed">{{ pressed }}</output>
    </div>
</template>
