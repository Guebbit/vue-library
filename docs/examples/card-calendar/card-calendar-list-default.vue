<script setup lang="ts">
import { UiCardCalendar } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region badges -->
    <div style="display: grid; gap: 28px">
        <div style="display: flex; gap: 20px; align-items: center">
            <UiCardCalendar
                date="2027-08-12"
                locale="en"
                short
                hide-head
                style="flex: none; width: 5em"
            />
            <div>
                <b>Shooting stars</b>
                <br />
                From the hill, 21:30
            </div>
        </div>
        <div style="display: flex; gap: 20px; align-items: center">
            <UiCardCalendar
                date="2027-08-14"
                locale="en"
                short
                hide-head
                style="flex: none; width: 5em"
            />
            <div>
                <b>Night sailing</b>
                <br />
                Old harbour, 19:00
            </div>
        </div>
        <div style="display: flex; gap: 20px; align-items: center">
            <UiCardCalendar
                date="2027-08-22"
                locale="en"
                short
                hide-head
                style="flex: none; width: 5em"
            />
            <div>
                <b>Open workshop</b>
                <br />
                All day, no ticket
            </div>
        </div>
    </div>
    <!-- #endregion badges -->
</template>
