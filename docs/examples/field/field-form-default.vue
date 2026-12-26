<script setup lang="ts">
import { UiButton, UiField, UiInput, UiInputTextarea } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region booking -->
    <form style="display: grid; gap: 16px; width: 22em; max-width: 100%" @submit.prevent>
        <UiField label="Name on the ticket" required>
            <UiInput
                model-value="Inês Duarte"
                autocomplete="name"
                variant="outlined"
                animate="hover"
            />
        </UiField>
        <UiField
            label="Email"
            hint="We send the tickets to this address."
            error="Write an address with an @."
            :invalid="false"
            required
        >
            <UiInput
                type="email"
                placeholder="name@example.com"
                autocomplete="email"
                variant="outlined"
                animate="hover"
            />
        </UiField>
        <UiField label="Note for the host" counter="17 / 140">
            <UiInputTextarea
                maxlength="140"
                model-value="We land at 22:40."
                variant="outlined"
                animate="hover"
            />
        </UiField>
        <div style="display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end">
            <UiButton type="reset" variant="tonal" animate="hover">Clear</UiButton>
            <UiButton type="submit" animate="hover">Book the trip</UiButton>
        </div>
    </form>
    <!-- #endregion booking -->
    <!-- #region one-row -->
    <form
        style="display: flex; gap: 12px; align-items: end; width: 26em; max-width: 100%"
        @submit.prevent
    >
        <UiField label="Discount code" style="flex: 1">
            <UiInput model-value="SPRING27" variant="outlined" animate="hover" />
        </UiField>
        <UiButton type="submit" variant="outlined" animate="hover">Apply</UiButton>
    </form>
    <!-- #endregion one-row -->
    <!-- #region small -->
    <form style="display: grid; gap: 12px; width: 16em; max-width: 100%" @submit.prevent>
        <UiField label="User">
            <UiInput
                model-value="ines.duarte"
                autocomplete="username"
                variant="tonal"
                size="sm"
                animate="hover"
            />
        </UiField>
        <UiField label="Password">
            <UiInput
                type="password"
                model-value="lisbon-porto"
                autocomplete="current-password"
                variant="tonal"
                size="sm"
                animate="hover"
            />
        </UiField>
        <UiButton type="submit" size="sm" block animate="hover">Sign in</UiButton>
    </form>
    <!-- #endregion small -->
</template>
