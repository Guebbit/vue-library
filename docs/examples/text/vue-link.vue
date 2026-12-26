<script setup lang="ts">
import { UiText } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region href -->
    <UiText href="#settings" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M10.1 4.8 10.4 1.6 13.6 1.6 13.9 4.8 15.7 5.6 18.2 3.5 20.5 5.8 18.4 8.3 19.2 10.1 22.4 10.4 22.4 13.6 19.2 13.9 18.4 15.7 20.5 18.2 18.2 20.5 15.7 18.4 13.9 19.2 13.6 22.4 10.4 22.4 10.1 19.2 8.3 18.4 5.8 20.5 3.5 18.2 5.6 15.7 4.8 13.9 1.6 13.6 1.6 10.4 4.8 10.1 5.6 8.3 3.5 5.8 5.8 3.5 8.3 5.6zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"
                />
            </svg>
        </template>
        Settings
    </UiText>
    <!-- #endregion href -->
    <!-- #region to -->
    <UiText to="/settings" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M10.1 4.8 10.4 1.6 13.6 1.6 13.9 4.8 15.7 5.6 18.2 3.5 20.5 5.8 18.4 8.3 19.2 10.1 22.4 10.4 22.4 13.6 19.2 13.9 18.4 15.7 20.5 18.2 18.2 20.5 15.7 18.4 13.9 19.2 13.6 22.4 10.4 22.4 10.1 19.2 8.3 18.4 5.8 20.5 3.5 18.2 5.6 15.7 4.8 13.9 1.6 13.6 1.6 10.4 4.8 10.1 5.6 8.3 3.5 5.8 5.8 3.5 8.3 5.6zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"
                />
            </svg>
        </template>
        Settings
    </UiText>
    <!-- #endregion to -->
    <!-- #region current -->
    <UiText to="/" current animate="active">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 3 2 11.5h3V21h5v-6h4v6h5v-9.5h3z" />
            </svg>
        </template>
        Home
    </UiText>
    <!-- #endregion current -->
    <!-- #region icon-after -->
    <UiText
        href="#more"
        icon-placement="end"
        animate="hover"
        :vars="{ 'active-rotate': '0deg', 'active-scale': 1, 'active-slide-x': '0.3em' }"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="m13 4.5 7.5 7.5L13 19.5 11.5 18l5-5H4v-2h12.5l-5-5z" />
            </svg>
        </template>
        Read more
    </UiText>
    <!-- #endregion icon-after -->
    <!-- #region disabled -->
    <UiText to="/settings" animate="hover" disabled>
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M10.1 4.8 10.4 1.6 13.6 1.6 13.9 4.8 15.7 5.6 18.2 3.5 20.5 5.8 18.4 8.3 19.2 10.1 22.4 10.4 22.4 13.6 19.2 13.9 18.4 15.7 20.5 18.2 18.2 20.5 15.7 18.4 13.9 19.2 13.6 22.4 10.4 22.4 10.1 19.2 8.3 18.4 5.8 20.5 3.5 18.2 5.6 15.7 4.8 13.9 1.6 13.6 1.6 10.4 4.8 10.1 5.6 8.3 3.5 5.8 5.8 3.5 8.3 5.6zM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z"
                />
            </svg>
        </template>
        Settings
    </UiText>
    <!-- #endregion disabled -->
</template>
