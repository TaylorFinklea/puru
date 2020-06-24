// suppressing ts errors for now until vue 3
//@ts-nocheck
import ParseService from "@/services/ParseService.ts"

export const namespaced = true

export const state = {
  currentUser: JSON.parse(localStorage.getItem("Parse/purucalc/currentUser")),
  allUsers: [],
}

export const mutations = {
  SET_CURRENT_USER(state, user) {
    state.currentUser = user
  },
  SET_ALL_USERS(state, users) {
    state.allUsers = users
  },
}

export const actions = {
  async login({ commit }, { username, password }) {
    try {
      const resp = await ParseService.loginUser(username, password)
      commit(
        "SET_CURRENT_USER",
        JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
      )
      return null
    } catch (error) {
      return error
    }
  },
  async logout({ commit }) {
    try {
      await ParseService.logoutUser()
      commit("SET_CURRENT_USER", null)
    } catch (error) {
      console.error(error)
    }
  },
  async register({ commit }, { username, password }) {
    try {
      await ParseService.registerUser(username, password)
      commit(
        "SET_CURRENT_USER",
        JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
      )
    } catch (error) {
      console.error(error)
    }
  },
  async update({ commit }, userObject) {
    try {
      await ParseService.updateUser(userObject)
      //commit(
      //  "SET_CURRENT_USER",
      //  JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
      //)
    } catch (error) {
      console.error(error)
    }
  },
  async fetchAllUsers({ commit }) {
    try {
      const response = await ParseService.getAllUsers()
      const allUsers = []
      for (let i = 0; i < response.length; i++) {
        allUsers.push(response[i].toJSON())
      }
      commit("SET_ALL_USERS", allUsers)
      return allUsers
    } catch (error) {
      console.error(error)
    }
  },
}

export const getters = {
  isAdmin: (state) => {
    return state.currentUser.isAdmin
  },
}
