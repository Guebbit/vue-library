<script setup lang="ts">
import { UiButton, UiHighlightPopup, UiHighlightRollup } from '@guebbit/vue-ui';
</script>

<template>
    <!-- #region filled -->
    <UiButton color="facebook" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Facebook</template>
    </UiButton>
    <UiButton color="youtube" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>YouTube</template>
    </UiButton>
    <UiButton color="twitch" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Twitch</template>
    </UiButton>
    <UiButton color="instagram" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Instagram</template>
    </UiButton>
    <UiButton color="tiktok" shape="pill" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>TikTok</template>
    </UiButton>
    <!-- #endregion filled -->
    <!-- #region tonal -->
    <UiButton color="facebook" variant="tonal" shape="rounded" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Facebook</template>
    </UiButton>
    <UiButton color="youtube" variant="tonal" shape="rounded" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>YouTube</template>
    </UiButton>
    <UiButton color="twitch" variant="tonal" shape="rounded" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Twitch</template>
    </UiButton>
    <UiButton color="instagram" variant="tonal" shape="rounded" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>Instagram</template>
    </UiButton>
    <UiButton color="tiktok" variant="tonal" shape="rounded" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
        <template #default>TikTok</template>
    </UiButton>
    <!-- #endregion tonal -->
    <!-- #region icons -->
    <UiButton href="#" icon-only label="Facebook" color="facebook" shape="circular" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <UiButton href="#" icon-only label="YouTube" color="youtube" shape="circular" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <UiButton href="#" icon-only label="Twitch" color="twitch" shape="circular" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <UiButton
        href="#"
        icon-only
        label="Instagram"
        color="instagram"
        shape="circular"
        animate="hover"
    >
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <UiButton href="#" icon-only label="TikTok" color="tiktok" shape="circular" animate="hover">
        <template #icon>
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
            </svg>
        </template>
    </UiButton>
    <!-- #endregion icons -->
    <!-- #region popup -->
    <UiHighlightPopup as="a" href="#" color="facebook" motion="fill" outlined animate="hover">
        Facebook
    </UiHighlightPopup>
    <UiHighlightPopup as="a" href="#" color="youtube" motion="fill" outlined animate="hover">
        YouTube
    </UiHighlightPopup>
    <UiHighlightPopup as="a" href="#" color="twitch" motion="fill" outlined animate="hover">
        Twitch
    </UiHighlightPopup>
    <UiHighlightPopup as="a" href="#" color="instagram" motion="fill" outlined animate="hover">
        Instagram
    </UiHighlightPopup>
    <UiHighlightPopup as="a" href="#" color="tiktok" motion="fill" outlined animate="hover">
        TikTok
    </UiHighlightPopup>
    <!-- #endregion popup -->
    <!-- #region rollup -->
    <UiHighlightRollup as="a" href="#" color="facebook" animate="hover">
        Facebook
    </UiHighlightRollup>
    <UiHighlightRollup as="a" href="#" color="youtube" animate="hover"> YouTube </UiHighlightRollup>
    <UiHighlightRollup as="a" href="#" color="twitch" animate="hover"> Twitch </UiHighlightRollup>
    <UiHighlightRollup as="a" href="#" color="instagram" animate="hover">
        Instagram
    </UiHighlightRollup>
    <UiHighlightRollup as="a" href="#" color="tiktok" animate="hover"> TikTok </UiHighlightRollup>
    <!-- #endregion rollup -->
</template>
