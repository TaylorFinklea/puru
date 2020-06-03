import ParseService from "@/services/ParseService.ts"

export const namespaced = true

export const state = {
  currentUser: JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
}

export const mutations = {
  SET_CURRENT_USER(state, user) {
    state.currentUser = user
  }
}

export const actions = {
  async login({ commit }, { username, password }) {
    try {
      const resp = await ParseService.loginUser(username, password)
      commit("SET_CURRENT_USER", resp.toJSON())
      return null
    } catch (error) {
      return error
    }
  },
  async register({ commit }, { username, password }) {
    try {
      const user = await ParseService.registerUser(username, password)
      commit("SET_CURRENT_USER", user.toJSON())
    } catch (error) {
      console.error(error)
    }
  }
}

export const getters = {}
