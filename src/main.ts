import Vue from "vue";
import App from "./App.vue";
import "./registerServiceWorker";
import router from "./router";
import store from "./store";
import vuetify from "./plugins/vuetify";

//import { LinearGaugePlugin } from "@syncfusion/ej2-vue-lineargauge";
import Vuelidate from "vuelidate";

//Vue.use(LinearGaugePlugin);
Vue.use(Vuelidate);

Vue.config.productionTip = false;

new Vue({
  router,
  store,
  vuetify,
  render: h => h(App)
}).$mount("#app");
