// suppressing ts errors for now until vue 3
//@ts-nocheck

import Vue from "vue"
import Vuex from "vuex"
import * as pool from "@/store/modules/pool.ts"
import * as user from "@/store/modules/user.ts"
import * as loading from "@/store/modules/loading.ts"

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    pool,
    user,
    loading,
  },
  state: {
    perPage: 3,
    version: "0.1.4",
  },
  mutations: {},
  actions: {},
  getters: {},
})
