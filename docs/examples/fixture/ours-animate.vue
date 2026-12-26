<script setup lang="ts">
import { UiFixture } from '../../../src/internal/fixture/UiFixture';
</script>

<template>
    <!-- #region active -->
    <UiFixture animate="active" active>Selected</UiFixture>
    <!-- #endregion active -->
    <!-- #region always -->
    <UiFixture animate="always">Always</UiFixture>
    <!-- #endregion always -->
</template>
