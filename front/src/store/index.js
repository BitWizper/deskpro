import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

export default new Vuex.Store({
  state: {
    snackbar: {
      show: false,
      message: '',
      color: 'success'
    }
  },
  mutations: {
    SHOW_SNACKBAR(state, payload) {
      state.snackbar.show = true
      state.snackbar.message = payload.message
      state.snackbar.color = payload.color || 'success'
    },
    HIDE_SNACKBAR(state) {
      state.snackbar.show = false
    }
  },
  actions: {
    showSuccess({ commit }, message) {
      commit('SHOW_SNACKBAR', { message, color: 'success' })
    },
    showError({ commit }, message) {
      commit('SHOW_SNACKBAR', { message, color: 'error' })
    },
    showWarning({ commit }, message) {
      commit('SHOW_SNACKBAR', { message, color: 'warning' })
    },
    hideSnackbar({ commit }) {
      commit('HIDE_SNACKBAR')
    }
  }
})