<script setup lang="ts">
import { ref, useTemplateRef } from 'vue';
import AppButton from './app-button.vue';
import AppField from './app-field.vue';
import AppSelect from './app-select.vue';
import { PhotoFan, SaveButton } from './photo-fan';

const name = ref('');

const error = ref<string>();

const size = ref<'s' | 'm'>('s');

const sizes = [
    { value: 's', label: 'Small' },
    { value: 'm', label: 'Medium' }
] as const;

const again = useTemplateRef<{ $el: HTMLElement }>('again');

const save = () => {
    error.value = name.value ? undefined : 'Write a name';
    again.value?.$el.focus();
};
</script>

<template>
    <AppField
        v-model="name"
        label="Name"
        hint="As on your card"
        :error="error"
        :input="{ size: 'sm', prefix: 'Dr' }"
    />
    <AppSelect v-model="size" :options="sizes" aria-label="Size" />
    <AppButton @click="save">
        <template #icon>
            <svg viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        Save
    </AppButton>
    <AppButton ref="again" variant="plain">Again</AppButton>
    <SaveButton variant="outlined" pressed />
    <PhotoFan />
</template>
