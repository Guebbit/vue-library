<script setup lang="ts">
import { UiInput, UiInputTextarea } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region textarea -->
    <UiInputTextarea
        label="Message"
        placeholder="It grows as you write"
        variant="outlined"
        animate="hover"
    />
    <!-- #endregion textarea -->
    <!-- #region search -->
    <UiInput
        type="search"
        label="Search"
        placeholder="Search"
        model-value="Lisbon"
        variant="tonal"
        shape="pill"
        animate="hover"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                    d="M10.5 4a6.5 6.5 0 0 1 5.2 10.4l4 4-1.4 1.4-4-4A6.5 6.5 0 1 1 10.5 4Zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9Z"
                />
            </svg>
        </template>
    </UiInput>
    <!-- #endregion search -->
    <!-- #region password -->
    <UiInput
        type="password"
        label="Password"
        model-value="correct horse"
        autocomplete="off"
        variant="outlined"
        animate="hover"
    />
    <!-- #endregion password -->
    <!-- #region number -->
    <UiInput
        type="number"
        label="Guests"
        :model-value="4"
        min="1"
        max="12"
        variant="outlined"
        animate="hover"
    />
    <!-- #endregion number -->
    <!-- #region date -->
    <UiInput
        type="date"
        label="Arrival"
        model-value="2027-03-14"
        variant="outlined"
        animate="hover"
    />
    <!-- #endregion date -->
    <!-- #region time -->
    <UiInput type="time" label="Check-in" model-value="15:30" variant="tonal" animate="hover" />
    <!-- #endregion time -->
    <!-- #region color -->
    <UiInput
        type="color"
        label="Pick the accent"
        model-value="#7c4dff"
        variant="outlined"
        animate="hover"
    >
        <template #end>
            <input type="text" aria-label="Accent, as a hex code" value="#7c4dff" size="8" />
        </template>
    </UiInput>
    <!-- #endregion color -->
    <!-- #region tel -->
    <UiInput
        type="tel"
        label="Phone"
        placeholder="+39 333 123 4567"
        autocomplete="off"
        animate="hover"
    />
    <!-- #endregion tel -->
</template>
