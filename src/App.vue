<template>
  <v-app>
    <v-app-bar app dark></v-app-bar>
  </v-app>
</template>

<script lang="ts">
import Vue from "vue";

export default Vue.extend({
  name: "App",

  components: {},

  data: () => ({
    showPassword: false
  })
});
</script>
