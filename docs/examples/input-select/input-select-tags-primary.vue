<script setup lang="ts">
import { UiInputSelectChips, UiInputSelectTags } from '@guebbit/vue-ui';

const guests = ['ines@example.org', 'kofi@example.org', 'marta@example'];

/** Says why a text is no address, or nothing. */
const addressError = (tag: string): string | undefined =>
    /@.+\../.test(tag) ? undefined : 'not an address';

const topics = [
    'css',
    'forms',
    'accessibility',
    'a-very-long-tag-that-somebody-pasted-from-a-spreadsheet-cell',
    'no-script',
    'dark theme',
    'v2',
    'pinned'
];

const pinned = ['pinned'];

const cities = ['Lisbon', 'Bergen'];

const players = ['Nora', 'Tomás'];

const rights = ['Read', 'Comment'];

const diets = [
    { value: 'vegetarian', label: 'Vegetarian' },
    { value: 'vegan', label: 'Vegan' },
    { value: 'gluten', label: 'No gluten' },
    { value: 'lactose', label: 'No lactose' },
    { value: 'nuts', label: 'No nuts', disabled: true }
];

const chosenDiets = ['vegetarian', 'gluten'];

const sizes = [
    { value: 's', label: 'Small' },
    { value: 'm', label: 'Medium' },
    { value: 'l', label: 'Large' }
];
</script>

<template>
    <!-- #region entry -->
    <UiInputSelectTags
        :model-value="guests"
        label="Add a guest"
        placeholder="Add a guest"
        :tag-error="addressError"
        variant="outlined"
        animate="hover"
        color="brand"
        style="width: 24em"
    />
    <!-- #endregion entry -->
    <!-- #region many -->
    <UiInputSelectTags
        :model-value="topics"
        label="Add a tag"
        placeholder="Add a tag"
        :fixed="pinned"
        variant="tonal"
        shape="rounded"
        animate="hover"
        color="brand"
        style="width: 22em"
    />
    <!-- #endregion many -->
    <!-- #region filled -->
    <UiInputSelectTags
        :model-value="cities"
        label="Add a city"
        placeholder="Add a city"
        size="lg"
        animate="hover"
        color="brand"
        style="width: 22em"
    />
    <!-- #endregion filled -->
    <!-- #region error -->
    <UiInputSelectTags
        :model-value="players"
        label="Players, four at least"
        placeholder="Two more"
        variant="outlined"
        animate="hover"
        color="brand"
        aria-invalid="true"
        style="width: 20em"
    />
    <!-- #endregion error -->
    <!-- #region disabled -->
    <UiInputSelectTags
        :model-value="rights"
        label="Rights"
        variant="outlined"
        disabled
        color="brand"
        style="width: 20em"
    />
    <!-- #endregion disabled -->
    <!-- #region chips -->
    <UiInputSelectChips
        :model-value="chosenDiets"
        name="isb-diet"
        label="Diet"
        :options="diets"
        shape="pill"
        color="brand"
        style="width: 22em"
    />
    <!-- #endregion chips -->
    <!-- #region chips-one -->
    <UiInputSelectChips
        model-value="m"
        name="isb-size"
        label="Size"
        :options="sizes"
        :multiple="false"
        size="sm"
        color="brand"
    />
    <!-- #endregion chips-one -->
</template>
