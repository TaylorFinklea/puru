import Vue from "vue"
import App from "./App.vue"
import "./registerServiceWorker"
import router from "./router"
import store from "./store"
import vuetify from "./plugins/vuetify"
import Parse from "parse"

import Vuelidate from "vuelidate"

Parse.initialize("purucalc")
Parse.serverURL = "http://10.15.1.199:1337/parse"

Vue.use(Vuelidate)

Vue.config.productionTip = false

new Vue({
  router,
  store: store,
  beforeCreate() {
    this.$store.commit("pool/INITIALIZE_STORE")
    this.$store.commit("user/INITIALIZE_STORE")
  },
  vuetify,
  render: h => h(App)
}).$mount("#app")
