import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router";
import "./style.css";

import ElementPlus from "element-plus";
import "element-plus/dist/index.css"; // 🔴 关键：不引这个就会全挤在一起

const app = createApp(App);
const pinia = createPinia();

app.use(pinia).use(router).use(ElementPlus).mount("#app");