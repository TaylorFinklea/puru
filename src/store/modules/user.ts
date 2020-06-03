import ParseService from "@/services/ParseService.ts"

export const namespaced = true

export const state = {
  currentUser: null
}

export const mutations = {
  INITIALIZE_STORE(state) {
    if (localStorage.getItem("Parse/purucalc/currentUser")) {
      state.currentUser = JSON.parse(
        localStorage.getItem("Parse/purucalc/currentUser")
      )
    } else {
      state.currentUser = null
    }
  },
  SET_CURRENT_USER(state, user) {
    state.currentUser = user
  }
}

export const actions = {
  async login({ commit }, { username, password }) {
    try {
      const resp = await ParseService.loginUser(username, password)
      console.log(resp)
      return null
    } catch (error) {
      return error
    }
  },
  async logout({ commit }) {
    try {
      const resp = await ParseService.logoutUser()
      console.log(resp)
      commit("SET_CURRENT_USER", Parse.User.current())
    } catch (error) {
      console.error(error)
    }
  },
  async register({ commit }, { username, password }) {
    try {
      await ParseService.registerUser(username, password)
      commit("SET_CURRENT_USER", Parse.User.current())
    } catch (error) {
      console.error(error)
    }
  },
  async update({ commit }, { userObject }) {
    try {
      await ParseService.updateUser(userObject)
      commit("SET_CURRENT_USER", Parse.User.current())
    } catch (error) {
      console.error(error)
    }
  }
}

export const getters = {}
