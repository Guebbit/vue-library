<template>
    <!-- Never loaded, only compiled: a wrong use that passes is an error here. -->

    <!-- @vue-expect-error the word is `outlined` -->
    <UiButton variant="outline">Save</UiButton>

    <!-- @vue-expect-error the router has no such location -->
    <UiButton :to="5">Save</UiButton>

    <!-- @vue-expect-error no such prop -->
    <UiButton colour="primary">Save</UiButton>
</template>
