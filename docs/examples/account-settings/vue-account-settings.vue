<script setup lang="ts">
import { reactive, ref } from 'vue';
import {
    UiButton,
    UiDisclosure,
    UiDisclosureGroup,
    UiField,
    UiInput,
    UiInputChoiceSwitch,
    UiInputSelect
} from '@guebbit/vue-ui';

const languages = [
    { value: 'en', label: 'English' },
    { value: 'it', label: 'Italian' },
    { value: 'pt', label: 'Portuguese' }
];

const stored = {
    name: 'Ines Carvalho',
    language: 'en',
    news: true,
    reminders: true,
    isPublic: false
};

const settings = reactive({ ...stored });

const saved = ref('nothing yet');

/** Stands for a request to your server. */
const save = () => {
    const { name, language } = Object.assign(stored, settings);
    saved.value = `${name}, ${language}`;
};

const undo = () => Object.assign(settings, stored);

/** The browser points at no field in a closed part: the part opens first. */
const check = ({ currentTarget }: Event) => {
    const form = currentTarget as HTMLFormElement;
    const wrong = form.querySelector(':invalid:not(fieldset)');
    const part = wrong?.closest('details');
    if (part) part.open = true;

    /** An opening part takes no focus in its first moment. */
    const report = () => {
        const isHidden = part?.open && !wrong?.checkVisibility();
        if (isHidden) requestAnimationFrame(report);
        else if (form.reportValidity()) save();
    };
    report();
};
</script>

<template>
    <form
        style="display: grid; gap: 16px; width: 28em; max-width: 100%"
        novalidate
        @submit.prevent="check"
    >
        <UiDisclosureGroup animate="hover">
            <UiDisclosure label="Profile" open>
                <div style="display: grid; gap: 16px">
                    <UiField
                        label="Name"
                        hint="Others see it."
                        error="Write a name."
                        :invalid="false"
                        required
                    >
                        <UiInput
                            v-model="settings.name"
                            variant="outlined"
                            animate="hover"
                            autocomplete="name"
                        />
                    </UiField>
                    <UiField label="Language">
                        <UiInputSelect
                            v-model="settings.language"
                            :options="languages"
                            variant="outlined"
                            animate="hover"
                        />
                    </UiField>
                </div>
            </UiDisclosure>
            <UiDisclosure label="Messages">
                <div style="display: grid; gap: 16px">
                    <UiInputChoiceSwitch
                        v-model="settings.news"
                        label="News"
                        note="Once a month."
                        animate="hover"
                    />
                    <UiInputChoiceSwitch
                        v-model="settings.reminders"
                        label="Reminders"
                        note="The day before a trip."
                        animate="hover"
                    />
                </div>
            </UiDisclosure>
            <UiDisclosure label="Privacy">
                <UiInputChoiceSwitch
                    v-model="settings.isPublic"
                    label="Show my trips to others"
                    animate="hover"
                />
            </UiDisclosure>
        </UiDisclosureGroup>
        <div style="display: flex; flex-wrap: wrap; gap: 12px">
            <UiButton type="submit" animate="hover">Save</UiButton>
            <UiButton variant="tonal" animate="hover" @click="undo">Undo</UiButton>
        </div>
        <div>
            Saved: <output aria-label="Saved">{{ saved }}</output>
        </div>
    </form>
</template>
