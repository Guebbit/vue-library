<script setup lang="ts">
import { UiButton, UiDropdown, UiDropdownGroup, UiDropdownItem } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region actions -->
    <UiButton color="brand" animate="hover" popovertarget="dropdown-actions-brand"
        >Photo<svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9.5l6 6 6-6" />
            </g></svg
    ></UiButton>
    <UiDropdown id="dropdown-actions-brand" color="brand">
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
        <UiDropdownItem>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="8" y="8" width="12" height="12" rx="1" />
                        <path d="M16 8V4H4v12h4" />
                    </g>
                </svg>
            </template>
            <template #default>Duplicate</template>
            <template #note><kbd>Ctrl D</kbd></template>
        </UiDropdownItem>
        <UiDropdownItem>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 15V3M7 8l5-5 5 5M5 13v8h14v-8" />
                    </g>
                </svg>
            </template>
            <template #default>Share</template>
        </UiDropdownItem>
        <UiDropdownItem disabled note="Owner only">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="5" y="11" width="14" height="10" rx="1" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </g>
                </svg>
            </template>
            <template #default>Lock</template>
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
    </UiDropdown>
    <!-- #endregion actions -->
    <!-- #region links -->
    <UiButton variant="tonal" color="brand" animate="hover" popovertarget="dropdown-links-brand"
        >Trails<svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9.5l6 6 6-6" />
            </g></svg
    ></UiButton>
    <UiDropdown id="dropdown-links-brand" color="brand">
        <UiDropdownItem href="#" note="12 km">Coast path</UiDropdownItem>
        <UiDropdownItem href="#" current note="8 km">Old railway</UiDropdownItem>
        <UiDropdownItem href="#" note="21 km">Three lakes</UiDropdownItem>
    </UiDropdown>
    <!-- #endregion links -->
    <!-- #region groups -->
    <UiButton variant="tonal" color="brand" animate="hover" popovertarget="dropdown-groups-brand"
        >Account<svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9.5l6 6 6-6" />
            </g></svg
    ></UiButton>
    <UiDropdown id="dropdown-groups-brand" as="div" color="brand">
        <UiDropdownGroup title="Nadia Brandt">
            <UiDropdownItem href="#">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <g fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 21c0-9 16-9 16 0" />
                        </g>
                    </svg>
                </template>
                <template #default>Profile</template>
            </UiDropdownItem>
            <UiDropdownItem href="#" note="2 new">
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <g fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="5" width="18" height="14" rx="1" />
                            <path d="M3 10h18" />
                        </g>
                    </svg>
                </template>
                <template #default>Payments</template>
            </UiDropdownItem>
        </UiDropdownGroup>
        <UiDropdownGroup title="Show me">
            <UiDropdownItem pressed>Weekends</UiDropdownItem>
            <UiDropdownItem :pressed="false">Holidays</UiDropdownItem>
        </UiDropdownGroup>
        <UiDropdownGroup>
            <UiDropdownItem>
                <template #icon>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <g fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M10 4H4v16h6M9 12h12M16 7l5 5-5 5" />
                        </g>
                    </svg>
                </template>
                <template #default>Sign out</template>
            </UiDropdownItem>
        </UiDropdownGroup>
    </UiDropdown>
    <!-- #endregion groups -->
    <!-- #region more -->
    <UiButton variant="tonal" color="brand" animate="hover" popovertarget="dropdown-more-brand"
        >File<svg class="button-icon" viewBox="0 0 24 24" aria-hidden="true">
            <g fill="none" stroke="currentColor" stroke-width="2">
                <path d="M6 9.5l6 6 6-6" />
            </g></svg
    ></UiButton>
    <UiDropdown id="dropdown-more-brand" color="brand">
        <UiDropdownItem>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 20l1-4L16 5l3 3L8 19z" />
                    </g>
                </svg>
            </template>
            <template #default>Open</template>
        </UiDropdownItem>
        <UiDropdownItem popovertarget="dropdown-more-send-brand">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M12 15V3M7 8l5-5 5 5M5 13v8h14v-8" />
                    </g>
                </svg>
            </template>
            <template #default>Send to</template>
            <template #nested>
                <UiDropdown id="dropdown-more-send-brand" placement="end" color="brand">
                    <UiDropdownItem>
                        <template #icon>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <g fill="none" stroke="currentColor" stroke-width="2">
                                    <rect x="3" y="5" width="18" height="14" rx="1" />
                                    <path d="M3 7l9 6 9-6" />
                                </g>
                            </svg>
                        </template>
                        <template #default>Mail</template>
                    </UiDropdownItem>
                    <UiDropdownItem>
                        <template #icon>
                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                <g fill="none" stroke="currentColor" stroke-width="2">
                                    <path
                                        d="M10 14l4-4M9 9l-4 4a4 4 0 0 0 6 6l3-3M15 15l4-4a4 4 0 0 0-6-6l-3 3"
                                    />
                                </g>
                            </svg>
                        </template>
                        <template #default>Copy a link</template>
                    </UiDropdownItem>
                </UiDropdown>
            </template>
        </UiDropdownItem>
        <UiDropdownItem>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M3 6h6l2 3h10v10H3z" />
                    </g>
                </svg>
            </template>
            <template #default>Move</template>
        </UiDropdownItem>
    </UiDropdown>
    <!-- #endregion more -->
    <!-- #region still -->
    <UiDropdown in-page color="brand">
        <UiDropdownItem href="#">
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="8" r="4" />
                        <path d="M4 21c0-9 16-9 16 0" />
                    </g>
                </svg>
            </template>
            <template #default>Profile</template>
        </UiDropdownItem>
        <UiDropdownItem href="#" current>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="3" y="5" width="18" height="14" rx="1" />
                        <path d="M3 10h18" />
                    </g>
                </svg>
            </template>
            <template #default>Payments</template>
        </UiDropdownItem>
        <UiDropdownItem disabled>
            <template #icon>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <g fill="none" stroke="currentColor" stroke-width="2">
                        <rect x="5" y="11" width="14" height="10" rx="1" />
                        <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                    </g>
                </svg>
            </template>
            <template #default>Lock</template>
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
    </UiDropdown>
    <!-- #endregion still -->
</template>
