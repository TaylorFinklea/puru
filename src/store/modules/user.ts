// suppressing ts errors for now until vue 3
//@ts-nocheck
import ParseService from "@/services/ParseService.ts"

export const namespaced = true

export const state = {
  currentUser: JSON.parse(localStorage.getItem("Parse/purucalc/currentUser")),
  isAdmin: false,
  allUsers: [],
}

export const mutations = {
  SET_CURRENT_USER(state, user) {
    state.currentUser = user
  },
  SET_IS_ADMIN(state, isAdmin) {
    state.isAdmin = isAdmin
  },
  SET_ALL_USERS(state, users) {
    state.allUsers = users
  },
}

export const actions = {
  async login({ commit }, { username, password }) {
    try {
      const resp = await ParseService.loginUser(username, password)
      const user = JSON.parse(
        localStorage.getItem("Parse/purucalc/currentUser")
      )
      const privs = await ParseService.getUserPrivs(user.Privs.objectId)
      const data = await ParseService.getUserData(user.Data.objectId)
      const settings = await ParseService.getUserSettings(
        user.Settings.objectId
      )
      user.Data = data?.toJSON()
      user.Privs = privs?.toJSON()
      user.Settings = settings?.toJSON()

      localStorage.setItem("Parse/purucalc/currentUser", JSON.stringify(user))

      commit("SET_CURRENT_USER", user)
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
  async updateUsername({ commit }, userObject) {
    try {
      await ParseService.updateUsername(userObject)
      //commit(
      //  "SET_CURRENT_USER",
      //  JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
      //)
    } catch (error) {
      console.error(error)
    }
  },
  async updatePassword({ commit }, userObject) {
    try {
      await ParseService.updatePassword(userObject)
      //commit(
      //  "SET_CURRENT_USER",
      //  JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
      //)
    } catch (error) {
      console.error(error)
    }
  },
  async updateOther({ commit }, userObject) {
    try {
      await ParseService.updateAnotherUser(userObject)
      //commit(
      //  "SET_CURRENT_USER",
      //  JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
      //)
    } catch (error) {
      console.error(error)
    }
  },
  async toggleAdmin({ commit }, userObject) {
    try {
      await ParseService.updateAdmin(userObject)
      //commit(
      //  "SET_CURRENT_USER",
      //  JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
      //)
    } catch (error) {
      console.error(error)
    }
  },
  async toggleDisabled({ commit }, userObject) {
    try {
      await ParseService.updateDisabled(userObject)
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
        const user = response[i].toJSON()
        const privs = await ParseService.getUserPrivs(user.Privs.objectId)
        const data = await ParseService.getUserData(user.Data.objectId)
        const settings = await ParseService.getUserSettings(
          user.Settings.objectId
        )
        user.Data = data?.toJSON()
        user.Privs = privs?.toJSON()
        user.Settings = settings?.toJSON()
        user.isAdmin = privs?.toJSON().isAdmin
        allUsers.push(user)
      }
      commit("SET_ALL_USERS", allUsers)
      return allUsers
    } catch (error) {
      console.error(error)
    }
  },
  async isAdmin({ commit, state }, objectId) {
    try {
      let resp
      if (objectId) {
        resp = await ParseService.getUserPrivs(objectId)
        return resp?.toJSON().isAdmin
      } else {
        resp = await ParseService.getUserPrivs(state.currentUser.Privs.objectId)
        const isAdmin = resp?.toJSON().isAdmin
        commit("SET_IS_ADMIN", isAdmin)
        return isAdmin
      }
    } catch (error) {
      console.error(error)
    }
  },
}

export const getters = {
  getIsAdmin: (state) => {
    return state.isAdmin
  },
}
