<script setup lang="ts">
import {
    UiInputSelect,
    UiInputSelectChips,
    UiInputSelectList,
    UiInputSelectTags
} from '@guebbit/vue-ui';

const cities = [
    { value: 'lisbon', label: 'Lisbon' },
    { value: 'bergen', label: 'Bergen' },
    { value: 'porto', label: 'Porto' }
];

const chosen = ['lisbon', 'porto'];

const tags = ['Lisbon', 'Porto'];
</script>

<template>
    <!-- #region plain -->
    <UiInputSelect
        model-value="lisbon"
        label="City"
        :options="cities"
        variant="plain"
        animate="hover"
        style="width: 12em"
    />
    <!-- #endregion plain -->
    <!-- #region flat -->
    <UiInputSelect
        model-value="lisbon"
        label="City"
        :options="cities"
        elevation="flat"
        animate="hover"
        style="width: 12em"
    />
    <!-- #endregion flat -->
    <!-- #region elevated -->
    <UiInputSelect
        model-value="lisbon"
        label="City"
        :options="cities"
        elevation="elevated"
        animate="hover"
        style="width: 12em"
    />
    <!-- #endregion elevated -->
    <!-- #region xs -->
    <UiInputSelect
        model-value="lisbon"
        label="City"
        :options="cities"
        size="xs"
        variant="outlined"
        animate="hover"
        style="width: 12em"
    />
    <!-- #endregion xs -->
    <!-- #region md: size unset -->
    <UiInputSelect
        model-value="lisbon"
        label="City"
        :options="cities"
        variant="outlined"
        animate="hover"
        style="width: 12em"
    />
    <!-- #endregion md -->
    <!-- #region xl -->
    <UiInputSelect
        model-value="lisbon"
        label="City"
        :options="cities"
        size="xl"
        variant="outlined"
        animate="hover"
        style="width: 12em"
    />
    <!-- #endregion xl -->
    <!-- #region success -->
    <UiInputSelectList
        :model-value="chosen"
        label="Cities"
        :options="cities"
        multiple
        status="success"
        variant="outlined"
        animate="hover"
        style="width: 14em"
    />
    <!-- #endregion success -->
    <!-- #region chips-error: error on chips -->
    <UiInputSelectChips label="Cities" :options="cities" status="error" />
    <!-- #endregion chips-error -->
    <!-- #region loading -->
    <div style="display: grid; gap: 12px; justify-items: start">
        <UiInputSelect
            model-value="lisbon"
            label="City"
            :options="cities"
            loading
            variant="outlined"
            animate="hover"
            style="width: 14em"
        />
        <UiInputSelectList
            :model-value="chosen"
            label="Cities"
            :options="cities"
            multiple
            loading
            variant="outlined"
            animate="hover"
            style="width: 14em"
        />
        <UiInputSelectTags
            :model-value="tags"
            label="Add a city"
            loading
            variant="outlined"
            animate="hover"
            style="width: 14em"
        />
    </div>
    <!-- #endregion loading -->
    <!-- #region readonly -->
    <div style="display: grid; gap: 12px; justify-items: start">
        <UiInputSelect
            model-value="lisbon"
            label="City"
            :options="cities"
            readonly
            variant="outlined"
            animate="hover"
            style="width: 14em"
        />
        <UiInputSelectList
            :model-value="chosen"
            label="Cities"
            :options="cities"
            multiple
            removable
            readonly
            variant="outlined"
            animate="hover"
            style="width: 14em"
        />
        <UiInputSelectTags
            :model-value="tags"
            label="Add a city"
            readonly
            variant="outlined"
            animate="hover"
            style="width: 14em"
        />
    </div>
    <!-- #endregion readonly -->
    <!-- #region disabled: a disabled list -->
    <UiInputSelectList
        :model-value="chosen"
        label="Cities"
        :options="cities"
        multiple
        disabled
        variant="outlined"
        style="width: 14em"
    />
    <!-- #endregion disabled -->
    <!-- #region active: animate active -->
    <UiInputSelect
        model-value="lisbon"
        label="City"
        :options="cities"
        active
        variant="outlined"
        animate="active"
        style="width: 12em"
    />
    <!-- #endregion active -->
    <!-- #region always: animate always -->
    <UiInputSelect
        model-value="lisbon"
        label="City"
        :options="cities"
        variant="outlined"
        animate="always"
        style="width: 12em"
    />
    <!-- #endregion always -->
</template>
