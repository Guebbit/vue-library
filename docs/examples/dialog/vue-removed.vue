<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiDialog } from '@guebbit/vue-ui';

const isOpen = ref(false);

const isThere = ref(true);

const isRefusing = ref(true);

const closings = ref<string[]>([]);
</script>

<template>
    <!-- #region v-if -->
    <UiButton animate="hover" @click="[(isThere = true), (isOpen = true)]">Open</UiButton>
    <UiDialog v-if="isThere" v-model:open="isOpen" title="Taken away">
        <p>The button removes the whole dialog.</p>
        <template #actions>
            <UiButton animate="hover" @click="isThere = false"> Remove </UiButton>
        </template>
    </UiDialog>
    <div>
        There: <output aria-label="There">{{ isThere }}</output>
    </div>
    <!-- #endregion v-if -->
    <!-- #region keep-alive -->
    <UiButton animate="hover" @click="isOpen = true">Open</UiButton>
    <UiButton variant="tonal" animate="hover" @click="isThere = !isThere">Change the view</UiButton>
    <KeepAlive>
        <UiDialog v-if="isThere" v-model:open="isOpen" title="Left behind">
            <p>The button leaves the view this dialog belongs to.</p>
            <template #actions>
                <UiButton animate="hover" @click="isThere = false">Go to another view</UiButton>
            </template>
        </UiDialog>
    </KeepAlive>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}</output>
    </div>
    <!-- #endregion keep-alive -->
    <!-- #region refused -->
    <UiButton animate="hover" @click="[(isOpen = true), (isRefusing = true)]">Open</UiButton>
    <UiDialog
        :open="isOpen"
        title="It stays"
        form-scope="actions"
        @update:open="(open) => (isOpen = open || isRefusing)"
        @close="(value) => closings.push(value || 'no button')"
    >
        <p>Your page may refuse: then it opens again at once.</p>
        <template #actions>
            <UiButton type="submit" variant="tonal" animate="hover" value="try">Close</UiButton>
            <UiButton type="submit" animate="hover" value="last" @click="isRefusing = false">
                Let it close
            </UiButton>
        </template>
    </UiDialog>
    <div>
        Closed by:
        <output aria-label="Closed by">{{ closings.join(', ') || 'nothing yet' }}</output>
    </div>
    <!-- #endregion refused -->
</template>
