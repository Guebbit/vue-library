<script setup lang="ts">
import { ref } from 'vue';
import { UiButton, UiPopover } from '@guebbit/vue-ui';

const isOpen = ref(false);

const isThere = ref(true);

const isRefusing = ref(true);
</script>

<template>
    <!-- #region v-if -->
    <UiButton animate="hover" popovertarget="popover-v-if">Open</UiButton>
    <UiPopover v-if="isThere" id="popover-v-if" title="Taken away">
        The button removes the whole box.
        <template #actions>
            <UiButton size="sm" animate="hover" @click="isThere = false">Remove</UiButton>
        </template>
    </UiPopover>
    <div>
        There: <output aria-label="There">{{ isThere }}</output>
    </div>
    <!-- #endregion v-if -->
    <!-- #region keep-alive -->
    <UiButton animate="hover" popovertarget="popover-keep-alive">Open</UiButton>
    <KeepAlive>
        <UiPopover v-if="isThere" id="popover-keep-alive" v-model:open="isOpen" title="Left behind">
            The button leaves the view this box belongs to.
            <template #actions>
                <UiButton size="sm" animate="hover" @click="isThere = false">
                    Go to another view
                </UiButton>
            </template>
        </UiPopover>
    </KeepAlive>
    <UiButton variant="tonal" animate="hover" @click="isThere = !isThere">Change the view</UiButton>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}</output>
    </div>
    <!-- #endregion keep-alive -->
    <!-- #region refused -->
    <UiButton animate="hover" popovertarget="popover-refused">Open</UiButton>
    <UiPopover
        id="popover-refused"
        :open="isOpen"
        title="It stays"
        @update:open="(open) => (isOpen = open || isRefusing)"
    >
        Your page may refuse: then it opens again at once.
        <template #actions>
            <UiButton size="sm" animate="hover" @click="[(isRefusing = false), (isOpen = false)]">
                Let it close
            </UiButton>
        </template>
    </UiPopover>
    <div>
        Open: <output aria-label="Open">{{ isOpen }}</output>
    </div>
    <!-- #endregion refused -->
</template>
