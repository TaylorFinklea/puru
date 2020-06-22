<template>
  <!-- Progress Bar -->
  <v-progress-linear
    :active="isLoading"
    value="loading"
    indeterminate
    app
    color="secondary"
  ></v-progress-linear>
</template>

<script lang="ts">
import Vue from "vue"
import { mapState } from "vuex"

// @group Components
// Loading bar for application. Provided by Vuetify Progress Linear.
// `Vuex Store - loading/loading`
export default {
  computed: {
    // @vuese
    // takes Vuex store 'loading' and returns true if it's not zero
    // @type Boolean
    isLoading() {
      if (this.loading === 0) return false
      else return true
    },
    // @vuese
    ...mapState("loading", ["loading"]),
  },
}
</script>

<style></style>
