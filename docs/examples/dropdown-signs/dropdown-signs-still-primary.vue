<script setup lang="ts">
import { UiDropdownItem, UiDropdownSigns } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region boards -->
    <UiDropdownSigns in-page color="brand">
        <UiDropdownItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 15h18l-3 5H6zM12 15V3l7 9h-7" />
                    </g>
                </svg>
            </template>
            <template #default>Boat house</template>
        </UiDropdownItem>
        <UiDropdownItem href="#" current>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path
                            d="M4 8h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h3v4h-3M8 5V3M12 5V3"
                        />
                    </g>
                </svg>
            </template>
            <template #default>Tea room</template>
        </UiDropdownItem>
        <UiDropdownItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 3c1 5 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-6 2 1 3 2 4-5z" />
                    </g>
                </svg>
            </template>
            <template #default>Fire pit</template>
        </UiDropdownItem>
        <UiDropdownItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 19V6M3 16h18v3M21 16v-4H9v4M6 12h1" />
                    </g>
                </svg>
            </template>
            <template #default>Cabins</template>
        </UiDropdownItem>
    </UiDropdownSigns>
    <!-- #endregion boards -->
    <!-- #region arrows -->
    <UiDropdownSigns in-page arrows color="brand">
        <UiDropdownItem href="#" note="12 km">Coast path</UiDropdownItem>
        <UiDropdownItem href="#" current note="8 km">Old railway</UiDropdownItem>
        <UiDropdownItem href="#" note="21 km">Three lakes</UiDropdownItem>
        <UiDropdownItem href="#" note="3 km">Night walk</UiDropdownItem>
    </UiDropdownSigns>
    <!-- #endregion arrows -->
    <!-- #region crooked -->
    <UiDropdownSigns in-page crooked color="brand">
        <UiDropdownItem href="#">Lemonade</UiDropdownItem>
        <UiDropdownItem href="#">Fresh bread</UiDropdownItem>
        <UiDropdownItem href="#">Honey</UiDropdownItem>
        <UiDropdownItem href="#">Old books</UiDropdownItem>
    </UiDropdownSigns>
    <!-- #endregion crooked -->
</template>
