import Vue from "vue";
import Vuex from "vuex";
import PoolService from "@/services/PoolService.ts";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    users: [],
    poolHistory: [],
    lastPoolReading: {},
    pools: [],
    perPage: 3,
    totalHistory: 0
  },
  mutations: {
    ADD_READING(state, reading) {
      state.poolHistory.push(reading);
    },
    SET_POOL_HISTORY(state, poolHistory) {
      state.poolHistory = poolHistory;
    },
    SET_LAST_POOL_READING(state, reading) {
      state.lastPoolReading = reading;
    },
    SET_TOTAL_POOL_HISTORY(state, total) {
      state.totalHistory = total;
    },
    SET_USERS(state, users) {
      state.users = users;
    }
  },
  actions: {
    async addPoolReading({ commit }, reading) {
      try {
        await PoolService.postPoolReading(reading);
        commit("ADD_READING", reading);
      } catch (error) {
        console.error(error);
      }
    },
    async fetchPoolHistory({ commit }, { page }) {
      try {
        const response = await PoolService.getPoolHistory(state.perPage, page);
        commit("SET_POOL_HISTORY", response.data);
        commit("SET_TOTAL_POOL_HISTORY", response.headers["x-total-count"]);
      } catch (error) {
        console.error(error);
      }
    },
    async fetchLastPoolReading({ commit }) {
      try {
        const response = await PoolService.getLastPoolReading();
        commit("SET_LAST_POOL_READING", response.data[0]);
      } catch (error) {
        console.log(error);
      }
    }
  },
  modules: {}
});
