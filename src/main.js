import { createApp } from 'vue';
import App from './App.vue';
import { revealDirective } from './composables/useScrollReveal.js';
import './assets/styles/main.scss';

const app = createApp(App);
app.directive('reveal', revealDirective);
app.mount('#app');
