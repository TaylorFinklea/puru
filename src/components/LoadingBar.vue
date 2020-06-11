<template>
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
export default Vue.extend({
  computed: {
    isLoading() {
      if (this.loading === 0) return false
      else return true
    },
    ...mapState("loading", ["loading"])
  }
})
</script>

<style></style>
