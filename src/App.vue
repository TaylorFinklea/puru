<template>
  <v-app>
    <AppBar />
    <v-content>
      <router-view></router-view>
    </v-content>
  </v-app>
</template>

<script lang="ts">
import Vue from "vue";
import AppBar from "@/components/AppBar.vue";

export default Vue.extend({
  name: "App",

  components: {
    AppBar
  },

  data: () => ({
    showPassword: false
  })
});
</script>
