<template>
  <v-app>
    <AppBar />
    <v-content>
      <LoadingBar />
      <router-view></router-view>
    </v-content>
  </v-app>
</template>

<script lang="ts">
import Vue from "vue"
import AppBar from "@/components/AppBar.vue"
import LoadingBar from "@/components/LoadingBar.vue"

export default Vue.extend({
  name: "App",

  components: {
    AppBar,
    LoadingBar
  },

  data: () => ({
    showPassword: false
  })
})
</script>
