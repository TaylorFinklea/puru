<template>
  <v-app>
    <v-card width="400" class="mx-auto mt-5">
      <!-- Title -->
      <v-card-title primary-title>
        <h1 class="display-1">Log Into Puru</h1>
      </v-card-title>

      <!-- Login Form -->
      <v-card-text>
        <!-- Prevent submit and send to method loginUser -->
        <v-form ref="loginForm" @submit.prevent="loginUser">
          <!-- Username field -->
          <v-text-field
            label="Username"
            v-model="username"
            prepend-icon="mdi-account-circle"
          />
          <!-- Password field with option to show password -->
          <v-text-field
            :type="showPassword ? 'text' : 'password'"
            label="Password"
            prepend-icon="mdi-lock"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            v-model="password"
            @click:append="showPassword = !showPassword"
          />
          <!-- If there is an error, it will display here underneath the password field -->
          <v-card-text
            class="d-flex error black--text justify-center"
            v-if="hasError"
          >
            {{ loginError }}
          </v-card-text>
          <v-divider></v-divider>
          <!-- Form Actions -->
          <v-card-actions>
            <v-btn :to="{ name: 'register' }" color="secondary">Register</v-btn>
            <v-spacer></v-spacer>
            <v-btn type="submit" color="primary">Login</v-btn>
          </v-card-actions>
        </v-form>
      </v-card-text>
    </v-card>
  </v-app>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
//import { mapActions } from "vuex"
//import { required } from "vuelidate/lib/validators"

// @group Views
// Main login screen.
export default {
  name: "LoginMain",

  data() {
    return {
      // @vuese
      // Switch for showing password
      showPassword: false,
      // @vuese
      // Model for username
      username: "",
      // @vuese
      // Model for password
      password: "",
      // @vuese
      // Switch for whether or not there is an error. If so, shows the error in the vcard
      hasError: false,
      // @vuese
      // Model for the error message
      loginError: "",
    }
  },

  methods: {
    // @vuese
    // Attempts to log in the user with the provided username and password.
    // Catches any errors from Parse and displays it to the user.
    // Only continues to home screen if there aren't any errors.
    async loginUser() {
      const error = await this.$store.dispatch("user/login", {
        username: this.username,
        password: this.password,
      })
      if (error) {
        this.hasError = true
        this.loginError = error.message
      } else {
        this.$router.push("/")
      }
    },
    //...mapActions("user", ["login"])
  },
}
</script>
