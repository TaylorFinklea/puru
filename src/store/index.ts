// suppressing ts errors for now until vue 3
//@ts-nocheck

import Vue from "vue"
import Vuex from "vuex"
import * as pool from "@/store/modules/pool.ts"
import * as _ from "lodash"

Vue.use(Vuex)

export default new Vuex.Store({
  modules: {
    pool
  },
  state: {
    users: [],
    perPage: 3
  },
  mutations: {
    SET_USERS(state, users) {
      state.users = users
    }
  },
  actions: {},
  getters: {}
})
