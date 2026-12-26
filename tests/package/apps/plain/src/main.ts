import { createApp } from 'vue';
import { VueUiPlugin } from '@guebbit/vue-ui/plugin';
import '@guebbit/css-ui/dist/css-ui.css';
import '@guebbit/css-ui/dist/roles.css';
import './theme.css';
import App from './app.vue';

createApp(App).use(VueUiPlugin).mount('#app');
