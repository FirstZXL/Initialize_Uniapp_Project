import { createSSRApp } from "vue";
import App from "./App.vue";
import { createPinia } from 'pinia'
import 'uno.css';

export function createApp() {
  const app = createSSRApp(App);

  // pinia
  app.use(createPinia())

  return {
    app,
  };
}
