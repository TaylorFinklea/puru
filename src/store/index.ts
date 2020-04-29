import Vue from "vue";
import Vuex from "vuex";
import PoolService from "@/services/PoolService.ts";
import * as _ from "lodash";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    users: [],
    poolHistory: [],
    lastPoolReading: {
      values: {}
    },
    pools: [],
    perPage: 3,
    totalHistory: 0,
    chemicalConstants: {
      chlorine: {
        dataRange: [0, 4],
        targetRange: [1, 2],
        name: "Free Available Chlorine",
        abb: "FAC",
        image: "@/assets/background.png"
      },
      totalChlorine: {
        dataRange: [0, 4],
        targetRange: [1, 2],
        name: "Total Available Chlorine",
        abb: "TAC",
        image: "../assets/background.png"
      },
      ph: {
        dataRange: [6, 9],
        targetRange: [7.4, 7.8],
        name: "pH",
        abb: "pH",
        image: "../assets/background.png"
      },
      cyanuric: {
        dataRange: [0, 300],
        targetRange: [30, 60],
        name: "Cyanuric Acid",
        abb: "CYA",
        image: "../assets/background.png"
      },
      alkalinity: {
        dataRange: [0, 200],
        targetRange: [50, 100],
        name: "Alkalinity",
        abb: "ALK",
        image: "../assets/background.png"
      },
      calciumHardness: {
        dataRange: [0, 200],
        targetRange: [0, 50],
        name: "Calcium Hardness",
        abb: "CA",
        image: "../assets/background.png"
      },
      sodium: {
        dataRange: [0, 4],
        targetRange: [1, 2],
        name: "Sodium",
        abb: "Na",
        image: "../assets/background.png"
      }
    }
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
  getters: {
    getLatestReading: state => {
      return _.merge(state.lastPoolReading.values, state.chemicalConstants);
    }
  },
  modules: {}
});
