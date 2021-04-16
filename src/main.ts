import Vue from "vue"
import App from "./App.vue"
import "./registerServiceWorker"
import router from "./router"
import store from "./store"
import vuetify from "./plugins/vuetify"
import Parse from "parse"
import chartist from "vue-chartist"
import Vuelidate from "vuelidate"
// import 'chartist-plugin-tooltips-updated/dist/chartist-plugin-tooltip.min'

Parse.initialize("purucalc")
Parse.serverURL = "http://10.0.0.108:1337/parse"

Vue.use(Vuelidate)
Vue.use(chartist)

Vue.config.productionTip = false

new Vue({
  router,
  store: store,
  beforeCreate() {
    this.$store.commit("pool/INITIALIZE_STORE")
  },
  vuetify,
  render: (h) => h(App),
}).$mount("#app")
