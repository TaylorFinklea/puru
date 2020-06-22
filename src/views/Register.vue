<template>
  <v-app>
    <v-card width="400" class="mx-auto mt-5">
      <!-- Title -->
      <v-card-title primary-title>
        <h1 class="display-1">Register New User</h1>
      </v-card-title>

      <!-- New User Form -->
      <v-card-text>
        <v-form ref="registerUserForm" @submit.prevent="registerUser">
          <!-- Username -->
          <v-text-field
            required
            label="Username"
            v-model="username"
            prepend-icon="mdi-account-circle"
            :error-messages="usernameErrors"
            @change="$v.username.$touch"
            @blur="$v.username.$touch"
          />
          <!-- Password -->
          <v-text-field
            :type="showPassword ? 'text' : 'password'"
            label="Password"
            prepend-icon="mdi-lock"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            v-model="password"
            :error-messages="passwordErrors"
            @click:append="showPassword = !showPassword"
            @change="$v.password.$touch"
            @blur="$v.password.$touch"
          />
          <!-- Confirm Password -->
          <v-text-field
            :type="showPassword ? 'text' : 'password'"
            label="Confirm Password"
            prepend-icon="mdi-lock"
            v-model="confirmPassword"
            :error-messages="confirmPasswordErrors"
            @click:append="showPassword = !showPassword"
            @change="$v.confirmPassword.$touch"
            @blur="$v.confirmPassword.$touch"
          />

          <v-divider></v-divider>
          <!-- Card Actions -->
          <v-card-actions>
            <!-- Cancel -->
            <v-btn :to="{ name: 'login' }" color="error">Cancel</v-btn>

            <v-spacer></v-spacer>

            <!-- Submit -->
            <v-btn type="submit" color="success">create</v-btn>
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
import { required, email, sameAs, minLength } from "vuelidate/lib/validators"

// @group Views
// Register a new user. Validation with vuelidate, then sent to the backend.
// Logs in the user after registration
// `Vuex Store - None`
export default {
  name: "RegisterUser",

  data() {
    return {
      // @vuese
      // Show the password
      showPassword: false,

      // @vuese
      // Vmodel for username
      username: "",

      // @vuese
      // Vmodel for password
      password: "",

      // @vuese
      // Vmodel for confirm password
      confirmPassword: "",
    }
  },

  methods: {
    // @vuese
    // Register new user to the backend if there are no validation errors.
    // Then send the user to the home screen.
    registerUser() {
      this.$v.$touch
      if (!this.$v.$invalid) {
        this.$store
          .dispatch("user/register", {
            username: this.username,
            password: this.password,
          })
          .then(() => this.$router.push({ name: "home" }))
      }
    },
  },
  computed: {
    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    usernameErrors() {
      const errors = []
      if (!this.$v.username.$dirty) return errors
      !this.$v.username.required && errors.push("Username Required")
      !this.$v.username.minLength &&
        errors.push("Username must be at least 2 characters")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    passwordErrors() {
      const errors = []
      if (!this.$v.password.$dirty) return errors
      !this.$v.password.required && errors.push("Password Required")
      !this.$v.password.minLength &&
        errors.push("Password must be at least 12 characters")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    confirmPasswordErrors() {
      const errors = []
      if (!this.$v.confirmPassword.$dirty) return errors
      !this.$v.confirmPassword.sameAsPassword &&
        errors.push("Passwords do not match")
      return errors
    },
  },

  validations: {
    username: {
      required,
      minLength: minLength(2),
    },
    password: {
      required,
      minLength: minLength(12),
    },
    confirmPassword: {
      sameAsPassword: sameAs("password"),
    },
  },
}
</script>
