import Vue from "vue";
import Vuex from "vuex";
import PoolService from "@/services/PoolService.ts";
import * as _ from "lodash";

Vue.use(Vuex);

export default new Vuex.Store({
  state: {
    users: [],
    poolHistory: [{}],
    lastPoolReading: {
      values: {}
    },
    lastPoolId: 0,
    pools: [],
    perPage: 3,
    totalHistory: 0,
    chemicalConstants: {
      chlorine: {
        dataRange: [0, 50],
        targetRange: [0.5, 2.1],
        name: "Free Available Chlorine",
        abb: "FAC",
        image: "background",
        colorPrimary: "yellow darken-3",
        colorSecondary: "yellow accent-1",
        step: ".1"
      },
      totalChlorine: {
        dataRange: [0, 50],
        targetRange: [0.5, 4],
        name: "Total Available Chlorine",
        abb: "TAC",
        image: "background",
        colorPrimary: "amber darken-3",
        colorSecondary: "amber accent-1",
        step: ".1"
      },
      ph: {
        dataRange: [6, 9],
        targetRange: [7.4, 7.8],
        name: "pH",
        abb: "pH",
        image: "background",
        colorPrimary: "pink",
        colorSecondary: "pink lighten-4",
        step: ".1"
      },
      cyanuric: {
        dataRange: [0, 300],
        targetRange: [30, 60],
        name: "Cyanuric Acid",
        abb: "CYA",
        image: "background",
        colorPrimary: "grey",
        colorSecondary: "grey lighten-4",
        step: "1"
      },
      alkalinity: {
        dataRange: [0, 400],
        targetRange: [50, 200],
        name: "Alkalinity",
        abb: "ALK",
        image: "background",
        colorPrimary: "green",
        colorSecondary: "green lighten-4",
        step: "1"
      },
      calciumHardness: {
        dataRange: [0, 500],
        targetRange: [0, 300],
        name: "Calcium Hardness",
        abb: "CA",
        image: "background",
        colorPrimary: "blue",
        colorSecondary: "blue lighten-4",
        step: "1"
      },
      sodium: {
        dataRange: [0, 4],
        targetRange: [1, 2],
        name: "Sodium",
        abb: "Na",
        image: "background",
        colorPrimary: "deep-orange darken-1",
        colorSecondary: "deep-orange lighten-4",
        step: ".1"
      }
    }
  },
  mutations: {
    ADD_READING(state, reading = {}) {
      state.poolHistory.push(reading);
    },
    SET_POOL_HISTORY(state, poolHistory) {
      state.poolHistory = poolHistory;
    },
    SET_LAST_POOL_READING(state, reading) {
      state.lastPoolReading = reading;
    },
    SET_LAST_POOL_ID(state, id) {
      state.lastPoolId = id;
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
    async fetchPoolHistory({ commit, state }, { perPage, page }) {
      try {
        const response = await PoolService.getPoolHistory(perPage, page);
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
    },
    async fetchLastPoolId({ commit }) {
      try {
        const response = await PoolService.getLastPoolId();
        commit("SET_LAST_POOL_ID", response.data[0]);
      } catch (error) {
        console.log(error);
      }
    }
  },
  getters: {
    getLatestReading: state => {
      return _.merge(state.lastPoolReading.values, state.chemicalConstants);
    },
    getEmptyReadingObject: state => {
      const emptyChems = {
        chlorine: {
          value: null,
          recorded: false
        },
        totalChlorine: {
          value: null,
          recorded: false
        },
        ph: {
          value: null,
          recorded: false
        },
        cyanuric: {
          value: null,
          recorded: false
        },
        alkalinity: {
          value: null,
          recorded: false
        },
        calciumHardness: {
          value: null,
          recorded: false
        },
        sodium: {
          value: null,
          recorded: false
        }
      };
      return _.merge(emptyChems, state.chemicalConstants);
    }
  },
  modules: {}
});
