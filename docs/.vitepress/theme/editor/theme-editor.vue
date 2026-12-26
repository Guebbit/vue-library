<script setup lang="ts">
/** The theme editor: where to start, five roles for two pages, the components in them, the file. */
import { useData } from 'vitepress';
import { computed, nextTick, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue';
import WordChoice from '../playground/word-choice.vue';
import '../playground/controls.css';
import './editor.css';
import {
    countWeak,
    type DarkBy,
    fileOf,
    MODES,
    type Mode,
    type Role,
    type RoleColors,
    parseTheme,
    schemeOf,
    type Theme,
    variablesOf,
    withEngaged,
    writeTheme
} from './model';
import { data } from './own-themes.data';
import { ROLES } from './line';
import { PRESETS } from './presets';
import RoleField from './role-field.vue';
import {
    canGoBack,
    canUndo,
    followStore,
    goBack,
    isAwake,
    line,
    linkTo,
    makeOwn,
    undo,
    wake,
    wearOver
} from './state';
import ThemePreview from './theme-preview.vue';

const { isDark } = useData();

/** Our own colours are no theme of the reader's: they have no line. */
const lineOf = (one: Theme): string | undefined => {
    const written = writeTheme(one);
    return written === writeTheme(data.site) ? undefined : written;
};

/**
 * The theme on the page. A line forgets that a text was chosen which is also the better one; while the
 * colours change here that is remembered.
 */
const theme = shallowRef<Theme>(data.site);

watch(
    line,
    (now) => {
        if (now !== lineOf(theme.value)) theme.value = parseTheme(now ?? '') ?? data.site;
    },
    { flush: 'sync', immediate: true }
);

const starts = { 'This site': data.site, 'Getting started': data.gettingStarted, ...PRESETS };

/** The page that is being changed and shown, whatever the site's own switch says. */
const mode = ref<Mode>('light');

onMounted(() => {
    wake();
    mode.value = isDark.value ? 'dark' : 'light';
});

const PAGE_NAMES: Record<Mode, string> = { light: 'The light page', dark: 'The dark page' };

const modeWords = MODES.map((value) => ({ name: PAGE_NAMES[value], value }));

const weak = computed(() => MODES.map((one) => countWeak(theme.value[one])));

const page = computed(() => theme.value[mode.value]);

/** Until the page is awake the components wear what the script in the head put on. */
const previewStyle = computed(() =>
    isAwake.value ? { ...variablesOf(page.value), colorScheme: schemeOf(page.value) } : undefined
);

/** What the last press did, where the page itself does not show it. */
const said = ref('');

const say = (isKept: boolean): void => {
    said.value = isKept ? '' : 'This browser keeps nothing: copy the file before you leave.';
};

/** Changes colours: of the theme the browser holds now, which another tab may have made. */
const change = (edit: () => Theme): void => {
    followStore();
    theme.value = edit();
    say(makeOwn(lineOf(theme.value)));
};

const changeRole = (role: Role, colors: Partial<RoleColors>): void =>
    change(() => ({
        ...theme.value,
        [mode.value]: { ...page.value, [role]: { ...page.value[role], ...colors } }
    }));

const top = useTemplateRef<HTMLElement>('top');

/** The pressed button goes, or can no longer be pressed: its neighbour takes the focus. */
const focusOn = async (name: 'undo' | 'reset'): Promise<void> => {
    await nextTick();
    const present = top.value?.querySelector<HTMLElement>(`[data-act=${name}]:not(:disabled)`);
    // After "Undo" of a preset nothing may be left to reset: the presets are always there.
    (present ?? top.value?.querySelector<HTMLElement>('[aria-pressed=true]'))?.focus();
};

const reset = (): Promise<void> => {
    say(wearOver(undefined));
    return focusOn('undo');
};

const bringBack = (): Promise<void> => {
    say(goBack());
    return focusOn('undo');
};

const undoLast = (): Promise<void> => {
    say(undo());
    return focusOn('reset');
};

const darkBy = ref<DarkBy>('system');

const DARK_WORDS: { name: string; value: DarkBy }[] = [
    { name: 'as the system says', value: 'system' },
    { name: 'by the class dark', value: 'class' },
    { name: 'none', value: 'none' }
];

const file = computed(() => fileOf(theme.value, darkBy.value));

const copy = async (text: string, words: string, instead: string): Promise<void> => {
    try {
        await navigator.clipboard.writeText(text);
        said.value = words;
    } catch {
        said.value = instead;
    }
};

const copyFile = (): Promise<void> =>
    copy(
        file.value,
        'Copied. It is your src/theme.css.',
        'The browser did not allow it: select the text and copy it.'
    );

const copyLink = (): Promise<void> => {
    const link = linkTo(writeTheme(theme.value));
    return copy(link, 'Copied. The link holds all the colours.', `Copy it by hand: ${link}`);
};
</script>

<template>
    <div class="theme-editor vp-raw" :class="{ 'theme-awake': isAwake }">
        <div class="theme-grid">
            <div ref="top" class="theme-top">
                <div class="theme-line" role="group" aria-label="Start from">
                    <b>Start from</b>
                    <div class="demo-words">
                        <button
                            v-for="(start, name) in starts"
                            :key="name"
                            type="button"
                            class="demo-word"
                            :aria-pressed="lineOf(start) === line"
                            @click="say(wearOver(lineOf(start)))"
                        >
                            <span class="theme-dots" aria-hidden="true">
                                <i
                                    v-for="role in ROLES.slice(0, 3)"
                                    :key="role"
                                    :style="{ background: `#${start[mode][role].color}` }"
                                />
                            </span>
                            {{ name }}
                        </button>
                    </div>
                </div>
                <div class="theme-line">
                    <b>Change</b>
                    <WordChoice
                        class="demo-is-set"
                        role="radiogroup"
                        aria-label="Change"
                        :words="modeWords"
                        :chosen="MODES.indexOf(mode)"
                        :has-rounds="false"
                        @choose="mode = $event as Mode"
                    >
                        <template #after="{ index }">
                            <span v-if="weak[index] > 0" class="theme-count">
                                ⚠︎ {{ weak[index] }}
                                <span class="visually-hidden">under the limit</span>
                            </span>
                        </template>
                    </WordChoice>
                    <button v-if="canUndo" type="button" data-act="undo" @click="undoLast">
                        Undo
                    </button>
                    <button v-if="canGoBack" type="button" @click="bringBack">Back to mine</button>
                    <button
                        type="button"
                        data-act="reset"
                        :disabled="line === undefined"
                        @click="reset"
                    >
                        Reset
                    </button>
                </div>
            </div>
            <ThemePreview part="strip" :style="previewStyle" />
            <div class="theme-roles">
                <RoleField
                    v-for="role in ROLES"
                    :key="role"
                    :role="role"
                    :page="page"
                    @change="changeRole(role, $event)"
                    @engage="change(() => withEngaged(theme, role, $event))"
                />
            </div>
            <ThemePreview part="scene" :style="previewStyle" />
        </div>
        <section class="theme-file" aria-labelledby="copy-your-theme">
            <h2 id="copy-your-theme">Copy your theme</h2>
            <div class="theme-line">
                <b>Dark page</b>
                <WordChoice
                    class="demo-is-set"
                    role="radiogroup"
                    aria-label="Dark page"
                    :words="DARK_WORDS"
                    :chosen="DARK_WORDS.findIndex(({ value }) => value === darkBy)"
                    :has-rounds="false"
                    @choose="darkBy = $event as DarkBy"
                />
            </div>
            <!-- It scrolls: the keyboard must reach it. -->
            <pre tabindex="0" role="region" aria-label="theme.css"><code>{{ file }}</code></pre>
            <div class="theme-line">
                <button type="button" @click="copyFile">Copy theme.css</button>
                <button type="button" @click="copyLink">Copy a link to it</button>
                <span role="status">{{ said }}</span>
            </div>
        </section>
    </div>
</template>
