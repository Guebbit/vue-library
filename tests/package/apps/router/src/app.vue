<template>
    <UiButton :to="{ name: 'home' }" animate="hover">Home</UiButton>
    <UiButton to="/settings" animate="hover">Settings</UiButton>
    <RouterView />
</template>
