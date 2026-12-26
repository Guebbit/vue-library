<script setup lang="ts">
import { ref } from 'vue';
import {
    UiButton,
    UiDialogEnvelope,
    UiDialogEnvelopeOpener,
    UiDisclosureFold,
    UiDropdownItem,
    UiDropdownSigns,
    UiPopoverComic
} from '@guebbit/vue-ui';

const isLetterOpen = ref(false);

const isListOpen = ref(false);

const isHintOpen = ref(false);

const isFoldOpen = ref(false);

const word = (isOpen: boolean) => (isOpen ? 'open' : 'closed');
</script>

<template>
    <div style="display: grid; gap: 16px; justify-items: center">
        <UiDialogEnvelopeOpener seal="4" animate="hover" @click="isLetterOpen = true">
            <strong>For the four of us</strong> A day outside
        </UiDialogEnvelopeOpener>
        <UiDialogEnvelope v-model:open="isLetterOpen" title="A day outside" seal="4">
            <UiDisclosureFold v-model:open="isFoldOpen" label="What do we take?" animate="hover">
                <template #panels>
                    <div>Two flasks of tea and the blue blanket.</div>
                    <div>The map, for the way back.</div>
                </template>
            </UiDisclosureFold>
            <div style="margin-block-start: 16px">
                <UiButton animate="hover" popovertarget="envelope-trails">Choose a trail</UiButton>
                <UiDropdownSigns id="envelope-trails" v-model:open="isListOpen" arrows>
                    <UiDropdownItem>Coast path</UiDropdownItem>
                    <UiDropdownItem interestfor="envelope-hint" aria-describedby="envelope-hint">
                        <template #default>Three lakes</template>
                        <template #nested>
                            <UiPopoverComic
                                id="envelope-hint"
                                v-model:open="isHintOpen"
                                tooltip
                                placement="end"
                            >
                                Bring a towel
                            </UiPopoverComic>
                        </template>
                    </UiDropdownItem>
                </UiDropdownSigns>
            </div>
        </UiDialogEnvelope>
        <div>
            Letter, sheet, trails, hint:
            <output aria-label="What is open">
                {{ [isLetterOpen, isFoldOpen, isListOpen, isHintOpen].map(word).join(', ') }}
            </output>
        </div>
    </div>
</template>
