<script setup lang="ts">
import { UiCardChooseOption } from '@guebbit/vue-ui';

const options = [
    { value: 'standard', label: 'Standard', note: 'Friday, free' },
    { value: 'express', label: 'Express', note: 'Tomorrow, € 6' }
];
</script>

<template>
    <!-- #region outlined -->
    <UiCardChooseOption
        title="How should it arrive?"
        :options="options"
        model-value="express"
        variant="outlined"
    />
    <!-- #endregion outlined -->
    <!-- #region plain -->
    <UiCardChooseOption
        title="How should it arrive?"
        :options="options"
        model-value="express"
        variant="plain"
    />
    <!-- #endregion plain -->
    <!-- #region flat -->
    <UiCardChooseOption
        title="How should it arrive?"
        :options="options"
        model-value="express"
        elevation="flat"
    />
    <!-- #endregion flat -->
    <!-- #region elevated -->
    <UiCardChooseOption
        title="How should it arrive?"
        :options="options"
        model-value="express"
        elevation="elevated"
    />
    <!-- #endregion elevated -->
    <!-- #region rounded -->
    <UiCardChooseOption
        title="How should it arrive?"
        :options="options"
        model-value="express"
        shape="rounded"
    />
    <!-- #endregion rounded -->
    <!-- #region blurred: blurred, over a picture -->
    <div style="padding: 24px; background: linear-gradient(120deg, #ffd9a0, #b8d8ff)">
        <UiCardChooseOption
            title="How should it arrive?"
            :options="options"
            model-value="express"
            variant="plain"
            blurred
        />
    </div>
    <!-- #endregion blurred -->
    <!-- #region hover -->
    <UiCardChooseOption
        title="How should it arrive?"
        :options="options"
        model-value="express"
        animate="hover"
    />
    <!-- #endregion hover -->
    <!-- #region active: active, while selected -->
    <UiCardChooseOption
        title="How should it arrive?"
        :options="options"
        model-value="express"
        animate="active"
        active
    />
    <!-- #endregion active -->
    <!-- #region always -->
    <UiCardChooseOption
        title="How should it arrive?"
        :options="options"
        model-value="express"
        animate="always"
    />
    <!-- #endregion always -->
    <!-- #region disabled -->
    <UiCardChooseOption
        title="How should it arrive?"
        :options="options"
        model-value="express"
        disabled
    />
    <!-- #endregion disabled -->
</template>
