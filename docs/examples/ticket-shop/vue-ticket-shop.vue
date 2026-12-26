<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
    UiButton,
    UiCardPricing,
    UiCardPricingGroup,
    UiCardTicket,
    UiDialog,
    UiField,
    UiInput
} from '@guebbit/vue-ui';

const passes = [
    { name: 'Friday', days: '7 June 2030', price: 24 },
    { name: 'Saturday', days: '8 June 2030', price: 32 },
    { name: 'Weekend', days: '7 to 9 June 2030', price: 64 }
];

const euro = new Intl.NumberFormat('en', { style: 'currency', currency: 'EUR' });

const chosen = ref(passes[0]);

const MOST = 8;

/** What stands in the field: any number, or none. */
const count = ref<number | null>(1);

/** The last right one: the ticket shows no sum that cannot be bought. */
const tickets = ref(1);

watch(count, (now) => {
    if (now && Number.isInteger(now) && now >= 1 && now <= MOST) tickets.value = now;
});

const total = computed(() => euro.format(chosen.value.price * tickets.value));

const isOpen = ref(false);

const choose = (pass: (typeof passes)[number]) => {
    chosen.value = pass;
    count.value = 1;
    isOpen.value = true;
};

const ordered = ref('nothing yet');

/** Stands for a request to your server. */
const order = () => {
    ordered.value = `${tickets.value} × ${chosen.value.name}, ${total.value}`;
    isOpen.value = false;
};
</script>

<template>
    <div style="display: grid; gap: 24px; width: 100%">
        <UiCardPricingGroup>
            <UiCardPricing
                v-for="pass in passes"
                :key="pass.name"
                :title="pass.name"
                :subtitle="pass.days"
                :price="pass.price"
                currency="EUR"
                locale="en"
                variant="outlined"
                animate="hover"
            >
                <template #actions>
                    <UiButton animate="hover" @click="choose(pass)">
                        Choose {{ pass.name }}
                    </UiButton>
                </template>
            </UiCardPricing>
        </UiCardPricingGroup>
        <div>
            Ordered: <output aria-label="Ordered">{{ ordered }}</output>
        </div>
    </div>
    <UiDialog
        v-model:open="isOpen"
        title="Your tickets"
        form-scope="all"
        :content-attrs="{ style: { display: 'grid', gap: '16px' } }"
        @submit.prevent="order"
    >
        <UiCardTicket
            stacked
            overline="Music by the lake"
            :title="chosen.name"
            :subtitle="chosen.days"
            :details="[
                { label: 'One ticket', value: euro.format(chosen.price) },
                { label: 'Together', value: total }
            ]"
        />
        <UiField
            label="How many"
            hint="Up to eight."
            error="Write a number from 1 to 8."
            :invalid="false"
            required
        >
            <UiInput
                v-model="count"
                type="number"
                min="1"
                :max="MOST"
                variant="outlined"
                animate="hover"
            />
        </UiField>
        <template #actions>
            <UiButton variant="tonal" animate="hover" @click="isOpen = false">Cancel</UiButton>
            <UiButton type="submit" animate="hover">Order</UiButton>
        </template>
    </UiDialog>
</template>
