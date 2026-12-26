<script setup lang="ts">
import { UiButtonExpressive, UiCardOverflow } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region narrow -->
    <div style="width: 320px; max-width: 100%">
        <UiCardOverflow
            overlay
            style="margin-top: 80px; margin-bottom: 80px"
            :background="{ src: 'https://placedog.net/1000/600', alt: '' }"
            title="The Long Way Down"
            :heading-level="2"
        >
            <template #media>
                <svg viewBox="0 0 300 400" fill="none" stroke-linecap="round" aria-hidden="true">
                    <g stroke="#9b8cff" stroke-opacity="0.5" stroke-width="7">
                        <path d="M78 150 C60 205 98 240 78 295 C65 332 88 358 76 388" />
                        <path d="M114 152 C99 215 132 262 114 322 C106 350 119 368 112 392" />
                        <path d="M186 152 C201 215 168 262 186 322 C194 350 181 368 188 392" />
                        <path d="M222 150 C240 205 202 240 222 295 C235 332 212 358 224 388" />
                    </g>
                    <g stroke="#6fd3f7" stroke-opacity="0.6" stroke-width="16">
                        <path d="M135 150 C119 200 152 235 134 285 C125 308 137 322 132 340" />
                        <path d="M165 150 C181 200 148 235 166 285 C175 308 163 322 168 340" />
                    </g>
                    <path
                        fill="#6fd3f7"
                        fill-opacity="0.6"
                        d="M60 150 C60 60 109 20 150 20 C191 20 240 60 240 150 C224 165 212 140 195 152 C179 165 166 140 150 152 C134 165 121 140 105 152 C88 165 76 140 60 150 Z"
                    />
                    <path
                        fill="#fff"
                        fill-opacity="0.25"
                        d="M91 112 C94 66 122 42 150 40 C125 56 112 82 109 116 C104 122 94 120 91 112 Z"
                    />
                </svg>
            </template>
            <p>
                Nunc orci metus, ornare non molestie ac, <a href="#narrow">ultrices eget dolor</a>.
                Mauris ac mattis lectus.
            </p>
            <UiButtonExpressive href="#narrow" variant="outlined">Lorem Ipsum</UiButtonExpressive>
        </UiCardOverflow>
    </div>
    <!-- #endregion narrow -->
</template>
