<script setup lang="ts">
import { ref } from 'vue';
import { UiCardCredit, UiField, UiInput } from '@guebbit/vue-ui';

const holder = ref('Ada Lovelace');

const number = ref('5200828282828210');

const expiration = ref('10/30');

/** Never given to the card. */
const code = ref('');

const isBack = ref(false);
</script>

<template>
    <form style="display: grid; gap: 24px; width: 22em; max-width: 100%" @submit.prevent>
        <UiCardCredit
            v-model:flipped="isBack"
            :holder="holder"
            :number="number"
            :expiration="expiration"
            show-number
        />
        <div style="display: grid; gap: 16px">
            <UiField label="Name on the card">
                <UiInput
                    v-model="holder"
                    autocomplete="cc-name"
                    variant="outlined"
                    animate="hover"
                />
            </UiField>
            <UiField label="Card number">
                <UiInput
                    v-model="number"
                    autocomplete="cc-number"
                    variant="outlined"
                    animate="hover"
                    inputmode="numeric"
                />
            </UiField>
            <UiField label="Expiry date">
                <UiInput
                    v-model="expiration"
                    autocomplete="cc-exp"
                    variant="outlined"
                    animate="hover"
                />
            </UiField>
            <UiField label="Security code">
                <UiInput
                    v-model="code"
                    autocomplete="cc-csc"
                    variant="outlined"
                    animate="hover"
                    inputmode="numeric"
                    @focus="isBack = true"
                    @blur="isBack = false"
                />
            </UiField>
        </div>
    </form>
</template>
