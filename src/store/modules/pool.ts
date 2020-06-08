// suppressing ts errors for now until vue 3
//@ts-nocheck
import ParseService from "@/services/ParseService.ts"
import * as _ from "lodash"

export const namespaced = true

export const state = {
  poolHistory: [{}],
  paginatedPoolHistory: [{}],
  lastPoolReading: {
    values: {}
  },
  reading: {},
  lastPoolId: 0,
  pools: [],
  currentPool: null,
  totalHistory: 0,
  lsiConstants: {
    dataRange: [-3, 3],
    targetRange: [-0.3, 0.3],
    name: "Water Balance Index (LSI)",
    label: "lsi",
    abb: "LSI",
    factorTemperature: [
      { temp: 32, index: 0.0 },
      { temp: 37, index: 0.1 },
      { temp: 46, index: 0.2 },
      { temp: 53, index: 0.3 },
      { temp: 60, index: 0.4 },
      { temp: 66, index: 0.5 },
      { temp: 76, index: 0.6 },
      { temp: 84, index: 0.7 },
      { temp: 94, index: 0.8 },
      { temp: 105, index: 0.9 }
    ],
    factorCalcium: [
      { ppm: 5, index: 0.3 },
      { ppm: 25, index: 1.0 },
      { ppm: 50, index: 1.3 },
      { ppm: 75, index: 1.5 },
      { ppm: 100, index: 1.6 },
      { ppm: 150, index: 1.8 },
      { ppm: 200, index: 1.9 },
      { ppm: 300, index: 2.1 },
      { ppm: 400, index: 2.2 },
      { ppm: 800, index: 2.5 }
    ],
    factorAlkalinity: [
      { ppm: 5, index: 0.7 },
      { ppm: 25, index: 1.4 },
      { ppm: 50, index: 1.7 },
      { ppm: 75, index: 1.9 },
      { ppm: 100, index: 2.0 },
      { ppm: 150, index: 2.2 },
      { ppm: 200, index: 2.3 },
      { ppm: 300, index: 2.5 },
      { ppm: 400, index: 2.6 },
      { ppm: 800, index: 2.9 }
    ],
    factorCyanuric: [
      { ph: 7.0, index: 0.23 },
      { ph: 7.2, index: 0.27 },
      { ph: 7.4, index: 0.31 },
      { ph: 7.6, index: 0.33 },
      { ph: 7.8, index: 0.35 },
      { ph: 8.0, index: 0.36 }
    ],
    factorTDS: [
      { ppm: 0, index: 12.1 },
      { ppm: 1000, index: 12.19 },
      { ppm: 2000, index: 12.29 },
      { ppm: 3000, index: 12.35 },
      { ppm: 4000, index: 12.41 }
    ]
  },
  chemicalConstants: {
    chlorine: {
      dataRange: [0, 50],
      targetRange: [2, 4],
      name: "Free Available Chlorine",
      label: "chlorine",
      abb: "FAC",
      colorPrimary: "yellow darken-3",
      colorPrimaryHex: "#F9A825",
      colorSecondary: "yellow accent-1",
      colorSecondaryHex: "#FFFF8D",
      colorLight: "yellow lighten-5",
      step: ".1"
    },
    combinedChlorine: {
      dataRange: [0, 10],
      targetRange: [0, 0.2],
      name: "Combined Chlorine",
      label: "combinedChlorine",
      abb: "CC",
      colorPrimary: "amber darken-3",
      colorPrimaryHex: "#FF8F00",
      colorSecondary: "amber accent-1",
      colorSecondaryHex: "#FFE57F",
      colorLight: "amber lighten-5",
      step: ".1"
    },
    ph: {
      dataRange: [6, 9],
      targetRange: [7.4, 7.6],
      name: "pH",
      label: "ph",
      abb: "pH",
      colorPrimary: "pink",
      colorPrimaryHex: "#E91E63",
      colorSecondary: "pink lighten-4",
      colorSecondaryHex: "#F8BBD0",
      colorLight: "pink lighten-5",
      step: ".1"
    },
    cyanuric: {
      dataRange: [0, 300],
      targetRange: [30, 60],
      name: "Cyanuric Acid",
      label: "cyanuric",
      abb: "CYA",
      colorPrimary: "grey",
      colorPrimaryHex: "#9E9E9E",
      colorSecondary: "grey lighten-4",
      colorSecondaryHex: "#F5F5F5",
      colorLight: "grey lighten-5",
      step: "1"
    },
    alkalinity: {
      dataRange: [0, 400],
      targetRange: [80, 120],
      name: "Alkalinity",
      label: "alkalinity",
      abb: "ALK",
      colorPrimary: "green",
      colorPrimaryHex: "#4CAF50",
      colorSecondary: "green lighten-4",
      colorSecondaryHex: "#C8E6C9",
      colorLight: "green lighten-5",
      step: "1"
    },
    calciumHardness: {
      dataRange: [0, 600],
      targetRange: [150, 400],
      name: "Calcium Hardness",
      label: "calciumHardness",
      abb: "CA",
      colorPrimary: "blue",
      colorPrimaryHex: "#2196F3",
      colorSecondary: "blue lighten-4",
      colorSecondaryHex: "#BBDEFB",
      colorLight: "blue lighten-5",
      step: "1"
    },
    sodium: {
      dataRange: [0, 10000],
      targetRange: [2700, 3500],
      name: "Sodium",
      label: "sodium",
      abb: "Na",
      colorPrimary: "deep-orange darken-1",
      colorPrimaryHex: "#F4511E",
      colorSecondary: "deep-orange lighten-4",
      colorSecondaryHex: "#FFCCBC",
      colorLight: "deep-orange lighten-5",
      step: "1"
    },
    tds: {
      dataRange: [0, 10000],
      targetRange: [0, 2000],
      name: "Total Dissolved Solids",
      label: "tds",
      abb: "TDS",
      colorPrimary: "brown darken-1",
      colorPrimaryHex: "#6D4C41",
      colorSecondary: "brown lighten-4",
      colorSecondaryHex: "#D7CCC8",
      colorLight: "brown lighten-5",
      step: "1"
    }
  }
}

export const mutations = {
  INITIALIZE_STORE(state, actions) {
    if (localStorage.getItem("currentPool")) {
      state.currentPool = JSON.parse(localStorage.getItem("currentPool"))
    }
  },
  ADD_READING(state, reading = {}) {
    state.poolHistory.push(reading)
  },
  UPDATE_READING(state, reading = {}) {
    const index = state.poolHistory.findIndex(
      r => r.objectId === reading.objectId
    )
    state.poolHistory.splice(index, 1, reading)
  },
  DELETE_READING(state, reading = {}) {
    state.poolHistory = [
      ...state.poolHistory.filter(r => r.objectId !== reading.objectId)
    ]
  },
  SET_POOL_HISTORY(state, poolHistory) {
    state.poolHistory = poolHistory
  },
  SET_PAGINATED_POOL_HISTORY(state, poolHistory) {
    state.poolHistory = poolHistory
  },
  SET_LAST_POOL_READING(state, reading) {
    state.lastPoolReading = reading
  },
  SET_LAST_POOL_ID(state, id) {
    state.lastPoolId = id
  },
  SET_TOTAL_POOL_HISTORY(state, total) {
    state.totalHistory = total
  },
  SET_READING(state, reading) {
    state.reading = reading
  },
  SET_POOLS(state, pools) {
    state.pools = pools
  },
  SET_CURRENT_POOL(state, pool) {
    state.currentPool = pool
  }
}

export const actions = {
  async addPoolReading({ commit }, reading) {
    try {
      //await PoolService.postPoolReading(reading);
      await ParseService.addToPoolHistory(reading)
      commit("ADD_READING", reading)
    } catch (error) {
      console.error(error)
    }
  },
  async updatePoolReading({ commit }, reading) {
    try {
      //await PoolService.postPoolReading(reading);
      await ParseService.updateReading(reading)
      commit("UPDATE_READING", reading)
    } catch (error) {
      console.error(error)
    }
  },
  async deletePoolReading({ commit }, reading) {
    try {
      //await PoolService.postPoolReading(reading);
      await ParseService.deleteReading(reading)
      commit("DELETE_READING", reading)
    } catch (error) {
      console.error(error)
    }
  },
  async fetchPoolHistoryPaginate({ commit, state }, { page, perPage }) {
    try {
      //const response = await PoolService.getPoolHistory(perPage, page);
      //commit("SET_POOL_HISTORY", response.data);
      //commit("SET_TOTAL_POOL_HISTORY", response.headers["x-total-count"]);
      const response = await ParseService.getPoolHistoryPaginate(
        page,
        perPage,
        state.currentPool.objectId
      )
      const poolHistory = []
      const length = response.length
      for (let i = 0; i < length; i++) {
        const reading = response[i].toJSON()

        // Get the pool object
        const pool = await ParseService.getPool(reading.pool.objectId)
        reading.pool = pool?.toJSON()

        poolHistory.push(reading)
      }

      commit("SET_PAGINATED_POOL_HISTORY", poolHistory)
      //commit("SET_TOTAL_POOL_HISTORY", length)
    } catch (error) {
      console.error(error)
    }
  },
  async fetchPoolHistory({ commit, state }) {
    try {
      //const response = await PoolService.getPoolHistory(perPage, page);
      //commit("SET_POOL_HISTORY", response.data);
      //commit("SET_TOTAL_POOL_HISTORY", response.headers["x-total-count"]);

      const response = await ParseService.getPoolHistory(
        state.currentPool.objectId
      )
      const poolHistory = []
      const length = response.length
      for (let i = 0; i < length; i++) {
        const reading = response[i].toJSON()

        // Get the pool object
        const pool = await ParseService.getPool(reading.pool.objectId)
        reading.pool = pool?.toJSON()

        poolHistory.push(reading)
      }
      commit("SET_POOL_HISTORY", poolHistory)
      commit("SET_TOTAL_POOL_HISTORY", length)
    } catch (error) {
      console.error(error)
    }
  },
  async fetchLastPoolReading({ commit, state, actions }) {
    try {
      if (state.currentPool) {
        const response = await ParseService.getLastPoolReading(
          state.currentPool.objectId
        )
        const newReading = response?.toJSON()

        // Get the pool object
        const pool = await ParseService.getPool(newReading.pool.objectId)
        newReading.pool = pool?.toJSON()

        commit("SET_LAST_POOL_READING", newReading)
        //commit("SET_CURRENT_POOL", pool?.toJSON())

        return newReading
      } else {
        const pool = await ParseService.getFirstPool()
        localStorage.setItem("currentPool", JSON.stringify(pool?.toJSON()))
        commit("SET_CURRENT_POOL", pool?.toJSON())

        const response = await ParseService.getLastPoolReading(
          state.currentPool.objectId
        )
        const newReading = response?.toJSON()

        // Get the pool object
        newReading.pool = pool?.toJSON()

        commit("SET_LAST_POOL_READING", newReading)
        //commit("SET_CURRENT_POOL", pool?.toJSON())

        return newReading
      }
    } catch (error) {
      console.error(error)
    }
  },
  async fetchReading({ commit, getters, state }, objectId: string) {
    const reading = getters.getReadingById(objectId)
    if (reading) {
      commit("SET_READING", reading)
      reading.values = _.merge(reading.values, state.chemicalConstants)
      return reading
    } else {
      const response = await ParseService.getReading(objectId)
      const newReading = response.toJSON()
      newReading.values = _.merge(newReading.values, state.chemicalConstants)

      // Get the pool object
      const pool = await ParseService.getPool(newReading.pool.objectId)
      newReading.pool = pool?.toJSON()

      commit("SET_READING", newReading)
      //commit("SET_CURRENT_POOL", pool?.toJSON())
      return newReading
    }
  },
  async addPool({ commit }, pool) {
    try {
      await ParseService.addPool(pool)
      //commit("SET_CURRENT_POOL", pool)
    } catch (error) {
      console.error(error)
    }
  },
  async updatePool({ commit }, pool) {
    try {
      //await PoolService.postPoolReading(reading);
      await ParseService.updatePool(pool)
      //commit("SET_CURRENT_POOL", pool)
    } catch (error) {
      console.error(error)
    }
  },
  async deletePool({ commit }, objectId: string) {
    try {
      //await PoolService.postPoolReading(reading);
      await ParseService.deletePool(objectId)
      //commit("UPDATE_POOL", pool)
    } catch (error) {
      console.error(error)
    }
  },
  async fetchPool({ commit }, objectId: string) {
    try {
      const pool = await ParseService.getPool(objectId)
      localStorage.setItem("currentPool", JSON.stringify(pool?.toJSON()))
      commit("SET_CURRENT_POOL", pool?.toJSON())
      //commit("SET_CURRENT_POOL", pool?.toJSON())
      return pool?.toJSON()
    } catch (error) {
      console.error(error)
    }
  },
  async fetchAllPools({ commit }) {
    try {
      const response = await ParseService.getAllPools()
      const pools = []
      const length = response.length
      for (let i = 0; i < length; i++) {
        const pool = response[i].toJSON()
        pools.push(pool)
      }
      commit("SET_POOLS", pools)
      return pools
    } catch (error) {
      console.error(error)
    }
  }
}

export const getters = {
  getLatestReading: state => {
    return _.merge(state.lastPoolReading.values, state.chemicalConstants)
  },
  getExistingReading: state => date => {
    return state.poolHistory.find(reading => reading.date === date)
  },
  getReading: state => {
    return _.merge(state.reading.values, state.chemicalConstants)
  },
  getReadingById: state => objectId => {
    return state.poolHistory.find(reading => reading.objectId === objectId)
  },
  getEmptyReadingObject: state => {
    const emptyChems = {
      chlorine: {
        value: null,
        recorded: false
      },
      combinedChlorine: {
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
      },
      tds: {
        value: null,
        recorded: false
      }
    }
    return _.merge(emptyChems, state.chemicalConstants)
  },
  getAllPools: actions => {
    return actions.fetchAllPools()
  }
}
