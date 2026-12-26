<script setup lang="ts">
import { UiDisclosure, UiDisclosureGroup } from '@guebbit/vue-ui';
</script>

<template>
    <UiDisclosureGroup animate="hover" style="width: 24em; max-width: 100%">
        <UiDisclosure open>
            <template #label>
                <h3 style="margin: 0; font: inherit">Getting here</h3>
            </template>
            The boat leaves from pier 4 every full hour.
        </UiDisclosure>
        <UiDisclosure>
            <template #label>
                <h3 style="margin: 0; font: inherit">Staying longer</h3>
            </template>
            From the third night the bicycle is free.
        </UiDisclosure>
    </UiDisclosureGroup>
</template>
