import { createApp } from 'vue';
import { createPinia } from 'pinia';
import App from './App.vue';
import { DexieRepositoryFactory } from './infrastructure/RepositoryFactory';

const app = createApp(App);
app.use(createPinia());

(async () => {
  await DexieRepositoryFactory.seedWorkers();
  app.mount('#app');
})();
