<template>
  <login-main></login-main>
</template>

<script lang="ts">
import Vue from "vue";
//import HelloWorld from "./components/HelloWorld.vue";
import LoginMain from "./components/LoginMain.vue";

export default Vue.extend({
  name: "App",

  components: {
    LoginMain
  },

  data: () => ({
    showPassword: false
  })
});
</script>
