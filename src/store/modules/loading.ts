// suppressing ts errors for now until vue 3
//@ts-nocheck
export const namespaced = true

export const state = {
  loading: 0
}

export const mutations = {
  ADD_LOADING(state: { loading: number }) {
    state.loading++
  },
  REMOVE_LOADING(state: { loading: number }) {
    state.loading--
  }
}

export const actions = {
  startLoading({ commit }) {
    console.log("loading")
    commit("ADD_LOADING")
  },
  stopLoading({ commit }) {
    console.log("not loading")
    commit("REMOVE_LOADING")
  }
}
