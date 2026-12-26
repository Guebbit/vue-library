import { createApp } from 'vue';
import { createRouter, createWebHistory } from 'vue-router';
import '@guebbit/css-ui/dist/roles.css';
import App from './app.vue';
import HomePage from './home-page.vue';

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'home', component: HomePage },
        { path: '/settings', name: 'settings', component: HomePage }
    ]
});

createApp(App).use(router).mount('#app');
