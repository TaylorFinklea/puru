<template>
  <v-app>
    <AppBar />
    <v-content>
      <LoadingBar />
      <router-view></router-view>
    </v-content>
    <v-footer padless>
      <v-col class="text-center pa-0" cols="12">
        <v-card-text>v{{ version }}</v-card-text>
      </v-col>
    </v-footer>
  </v-app>
</template>

<script lang="ts">
import Vue from "vue"
import AppBar from "@/components/AppBar.vue"
import LoadingBar from "@/components/LoadingBar.vue"
import { mapState } from "vuex"

export default Vue.extend({
  name: "App",

  components: {
    AppBar,
    LoadingBar,
  },
  computed: {
    ...mapState(["version"]),
  },
})
</script>
<style>
@import "https://cdn.jsdelivr.net/chartist.js/latest/chartist.min.css";
</style>
