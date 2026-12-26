<script setup lang="ts">
import { UiButtonIconFocus } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region send -->
    <UiButtonIconFocus shape="rounded" size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 20.5v-7l9-1.5-9-1.5v-7L22 12z" />
            </svg>
        </template>
        <template #default>Send</template>
    </UiButtonIconFocus>
    <!-- #endregion send -->
    <!-- #region download -->
    <UiButtonIconFocus variant="outlined" size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M11 3h2v9l3.5-3.5L18 10l-6 6-6-6 1.5-1.5L11 12zM4 19h16v2H4z" />
            </svg>
        </template>
        <template #default>Download</template>
    </UiButtonIconFocus>
    <!-- #endregion download -->
    <!-- #region buy -->
    <UiButtonIconFocus shape="pill" size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7 8V7a5 5 0 0 1 10 0v1h3l1 13H3L4 8zm2 0h6V7a3 3 0 0 0-6 0z" />
            </svg>
        </template>
        <template #default>Add to bag</template>
    </UiButtonIconFocus>
    <!-- #endregion buy -->
    <!-- #region open -->
    <UiButtonIconFocus size="lg" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M12 2a7 7 0 0 1 7 7c0 5-7 13-7 13S5 14 5 9a7 7 0 0 1 7-7zm0 4.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z"
                />
            </svg>
        </template>
        <template #default>Open map</template>
    </UiButtonIconFocus>
    <!-- #endregion open -->
</template>
