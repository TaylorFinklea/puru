<template>
  <v-app>
    <AppBar />
    <v-content>
      <v-sheet id="main-scroll" class="overflow-y-auto" max-height="600">
        <router-view></router-view>
      </v-sheet>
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
