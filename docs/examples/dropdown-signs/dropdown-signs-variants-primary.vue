<script setup lang="ts">
import { UiDropdownItem, UiDropdownSigns } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region outlined -->
    <UiDropdownSigns in-page variant="outlined" color="brand">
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
    <!-- #endregion outlined -->
    <!-- #region tonal -->
    <UiDropdownSigns in-page variant="tonal" color="brand">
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
    <!-- #endregion tonal -->
    <!-- #region one-colour -->
    <UiDropdownSigns in-page color="brand" :vars="{ 'hue-step': 0 }">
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
    <!-- #endregion one-colour -->
    <!-- #region states -->
    <UiDropdownSigns in-page color="brand">
        <UiDropdownItem>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 20l1-4L16 5l3 3L8 19z" />
                    </g>
                </svg>
            </template>
            <template #default>Rename</template>
            <template #note><kbd>F2</kbd></template>
        </UiDropdownItem>
        <UiDropdownItem pressed>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="5" y="11" width="14" height="10" rx="1" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </g>
                </svg>
            </template>
            <template #default>Pinned</template>
        </UiDropdownItem>
        <UiDropdownItem disabled>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 15V3M7 8l5-5 5 5M5 13v8h14v-8" />
                    </g>
                </svg>
            </template>
            <template #default>Share</template>
        </UiDropdownItem>
        <UiDropdownItem danger>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14" />
                    </g>
                </svg>
            </template>
            <template #default>Delete</template>
        </UiDropdownItem>
    </UiDropdownSigns>
    <!-- #endregion states -->
</template>
