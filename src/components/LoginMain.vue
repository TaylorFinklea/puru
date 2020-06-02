<template>
  <v-app>
    <v-card width="400" class="mx-auto mt-5">
      <v-card-title primary-title>
        <h1 class="display-1">Log Into Puru</h1>
      </v-card-title>
      <v-card-text>
        <v-form ref="loginForm" @submit.prevent="loginUser">
          <v-text-field
            label="Username"
            v-model="username"
            prepend-icon="mdi-account-circle"
          />
          <v-text-field
            :type="showPassword ? 'text' : 'password'"
            label="Password"
            prepend-icon="mdi-lock"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            v-model="password"
            @click:append="showPassword = !showPassword"
          />
        </v-form>
      </v-card-text>
      <v-divider></v-divider>
      <v-card-actions>
        <v-btn type="submit" color="primary">Register</v-btn>
        <v-spacer></v-spacer>
        <v-btn color="info">Login</v-btn>
      </v-card-actions>
    </v-card>
  </v-app>
</template>

<script lang="ts">
import Vue from "vue"

export default Vue.extend({
  name: "LoginMain",

  data() {
    return {
      showPassword: false,
      username: "",
      password: ""
    }
  },

  methods: {
    loginUser() {
      console.log(this.username)
      console.log(this.password)
      this.$store
        .dispatch("user/login", {
          username: this.username,
          password: this.password
        })
        .then(() => this.$router.push({ name: "home" }))
    }
  }
})
</script>
