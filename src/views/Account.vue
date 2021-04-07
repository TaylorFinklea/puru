<template>
  <v-container>
    <v-card>
      <!-- Flexbox for title and buttons -->
      <v-row>
        <v-col cols="12" sm="4">
          <!-- Title -->
          <v-card-title class="title py-0">
            <v-icon left color="primary">mdi-account-circle</v-icon>
            {{ pendingUserEdit.username }}
          </v-card-title>
        </v-col>

        <v-col cols="12" sm="8">
          <!-- Buttons -->
          <v-card-actions class="d-flex justify-end">
            <!-- Password -->
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  v-on="on"
                  class="ml-3"
                  @click.stop="passwordDialog = true"
                >
                  <v-icon>mdi-account-lock</v-icon>
                </v-btn>
              </template>
              <!-- Tooltip text -->
              <span>Change Password</span>
            </v-tooltip>

            <!-- Username -->
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  v-on="on"
                  class="ml-3"
                  @click.stop="usernameDialog = true"
                >
                  <v-icon>mdi-account-edit</v-icon>
                </v-btn>
              </template>
              <!-- Tooltip text -->
              <span>Edit Username</span>
            </v-tooltip>

            <!-- Edit -->
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn v-on="on" class="ml-3" @click.stop="editDialog = true">
                  <v-icon>mdi-account-cog</v-icon>
                </v-btn>
              </template>
              <!-- Tooltip text -->
              <span>Edit User</span>
            </v-tooltip>
          </v-card-actions>
        </v-col>
      </v-row>

      <!-- Account information -->

      <!-- User Type -->
      <v-card-text class="subtitle-1 py-0 text--primary">
        {{ pendingUserEdit.Privs.isAdmin ? "Admin User" : "Standard User" }}
      </v-card-text>

      <!-- Name -->
      <v-card-text
        v-if="pendingUserEdit.Data.firstName || pendingUserEdit.Data.lastName"
        class="pt-0 text--primary"
      >
        {{ pendingUserEdit.Data.firstName }}
        {{ pendingUserEdit.Data.lastName }}
      </v-card-text>

      <!-- Email -->
      <v-card-text v-if="pendingUserEdit.email" class="py-0 text--primary">
        <b>Email</b>
        - {{ pendingUserEdit.email }}
      </v-card-text>

      <!-- Localization -->
      <v-card-text class="pt-0 text--primary">
        <b>Units</b>
        -
        {{ pendingUserEdit.Settings.imperialUnits ? "Imperial" : "Metric" }}
      </v-card-text>
    </v-card>

    <!-- Password -->
    <v-dialog persistent v-model="passwordDialog" max-width="300">
      <v-card>
        <!-- Title -->
        <v-card-title class="headline">
          Change Password for
          {{ pendingUserEdit.username.toUpperCase() }}
        </v-card-title>
        <!-- Warning Text -->
        <v-card-text class="red--text text--primary">
          <b>You will be logged out if you click Submit</b>
        </v-card-text>
        <!-- Edit Password Form -->
        <v-form ref="editUserForm" @submit.prevent="updatePassword">
          <!-- Password -->
          <v-text-field
            :type="showPassword ? 'text' : 'password'"
            class="mx-4"
            label="Password"
            prepend-icon="mdi-lock"
            :append-icon="showPassword ? 'mdi-eye' : 'mdi-eye-off'"
            v-model="pendingUserEdit.password"
            :error-messages="passwordErrors"
            @click:append="showPassword = !showPassword"
            @blur="$v.pendingUserEdit.password.$touch"
          />
          <!-- Confirm Password -->
          <v-text-field
            :type="showPassword ? 'text' : 'password'"
            class="mx-4"
            label="Confirm Password"
            prepend-icon="mdi-lock"
            v-model="pendingUserEdit.confirmPassword"
            :error-messages="confirmPasswordErrors"
            @click:append="showPassword = !showPassword"
            @blur="$v.pendingUserEdit.confirmPassword.$touch"
          />
          <!-- Actions -->
          <v-card-actions>
            <!-- Cancel -->
            <v-btn color="error" @click="stopPendingEdit()">CANCEL</v-btn>

            <v-spacer></v-spacer>

            <!-- Submit -->
            <v-btn color="primary" type="submit">SUBMIT</v-btn>
          </v-card-actions>
        </v-form>
      </v-card>
    </v-dialog>

    <!-- Username -->
    <v-dialog persistent v-model="usernameDialog" max-width="300">
      <v-card>
        <!-- Title -->
        <v-card-title class="headline">
          Edit
          {{ pendingUserEdit.username.toUpperCase() }}
        </v-card-title>
        <!-- Warning Text -->
        <v-card-text class="red--text text--primary">
          <b>You will be logged out if you click Submit</b>
        </v-card-text>

        <!-- Username Edit Form -->
        <v-form ref="editUserForm" @submit.prevent="updateUsername">
          <v-text-field
            v-model="pendingUserEdit.username"
            class="mx-4"
            :error-messages="usernameErrors"
            label="Username"
            type="text"
            placeholder="Username"
            @blur="$v.pendingUserEdit.username.$touch()"
          ></v-text-field>

          <!-- Actions -->
          <v-card-actions>
            <v-btn color="error" @click="stopPendingEdit()">CANCEL</v-btn>
            <v-spacer></v-spacer>
            <v-btn color="primary" type="submit">SUBMIT</v-btn>
          </v-card-actions>
        </v-form>
      </v-card>
    </v-dialog>

    <!-- Edit -->
    <v-dialog persistent v-model="editDialog" max-width="300">
      <v-card>
        <!-- Title -->
        <v-card-title class="headline">
          Edit
          {{ pendingUserEdit.username.toUpperCase() }}?
        </v-card-title>

        <!-- Warning Text -->
        <v-card-text class="red--text text--primary">
          <b>You will be logged out if you click Submit</b>
        </v-card-text>

        <!-- Edit User Form -->
        <v-form ref="editUserForm" @submit.prevent="updateUser">
          <!-- Email -->
          <v-text-field
            v-model="pendingUserEdit.email"
            class="mx-4"
            label="Email Address"
            type="text"
            placeholder="Email Address"
          ></v-text-field>

          <!-- First Name -->
          <v-text-field
            v-model="pendingUserEdit.Data.firstName"
            class="mx-4"
            label="First Name"
            type="text"
            placeholder="First Name"
          ></v-text-field>

          <!-- Last Name -->
          <v-text-field
            v-model="pendingUserEdit.Data.lastName"
            class="mx-4"
            label="Last Name"
            type="text"
            placeholder="Last Name"
          ></v-text-field>

          <!-- Imperial or Metric -->
          <v-switch
            v-model="pendingUserEdit.Settings.imperialUnits"
            inset
            label="Imperial Units"
            class="mx-4"
          ></v-switch>

          <!-- Dark or Light Theme -->
          <v-switch
            v-model="pendingUserEdit.Settings.darkTheme"
            inset
            label="Dark Theme"
            class="mx-4"
          ></v-switch>

          <!-- Actions -->
          <v-card-actions>
            <v-btn color="error" @click="stopPendingEdit()">CANCEL</v-btn>
            <v-spacer></v-spacer>
            <v-btn color="primary" type="submit">SUBMIT</v-btn>
          </v-card-actions>
        </v-form>
      </v-card>
    </v-dialog>

    <!-- Password Snackbar -->
    <v-snackbar
      v-model="passwordSnackbar"
      color="info"
      multi-line
      top
      :timeout="5000"
      >Password has been changed. Logging out in 5 seconds.</v-snackbar
    >

    <!-- Username Snackbar -->
    <v-snackbar
      v-model="usernameSnackbar"
      color="info"
      multi-line
      top
      :timeout="5000"
    >
      Username has been changed to -
      <b>{{ pendingUserEdit.username }}</b
      >. Logging out in 5 seconds.
    </v-snackbar>

    <!-- Edit Snackbar -->
    <v-snackbar
      v-model="editSnackbar"
      color="info"
      multi-line
      top
      :timeout="5000"
      >User has been changed. Logging out in 5 seconds.</v-snackbar
    >
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"
import {
  required,
  requiredIf,
  email,
  sameAs,
  minLength,
} from "vuelidate/lib/validators"

import * as _ from "lodash"

// @group Views
// Edit account details, reset password, change username or email.
// Perform all of the secure actions that an admin can't perform
// on an account.
// `Vuex Store - "user/CurrentUser"`
export default {
  data() {
    return {
      //@vuese
      // Defaults to blank object for user update,
      // Replaced with user to be edited when edit icon is clicked
      pendingUserEdit: { username: "", objectId: "" },

      // @vuese
      // show the edit dialog
      editDialog: false,

      // @vuese
      // show the edit snackbar
      editSnackbar: false,

      // @vuese
      // show the password reset dialog
      passwordDialog: false,

      // @vuese
      // show the password reset snackbar
      passwordSnackbar: false,

      // @vuese
      // show the username change dialog
      usernameDialog: false,

      // @vuese
      // show the username change snackbar
      usernameSnackbar: false,

      // @vuese
      // show the password
      showPassword: false,
    }
  },
  created() {
    // set the temp object to the passed in user and edit that
    this.pendingUserEdit = _.cloneDeep(this.currentUser)
  },
  computed: {
    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    usernameErrors() {
      const errors = []
      if (!this.$v.pendingUserEdit.username.$dirty) return errors
      !this.$v.pendingUserEdit.username.required &&
        errors.push("Username Required")
      !this.$v.pendingUserEdit.username.minLength &&
        errors.push("Username must be at least 2 characters")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    passwordErrors() {
      const errors = []
      if (!this.$v.pendingUserEdit.password.$dirty) return errors
      !this.$v.pendingUserEdit.password.required &&
        errors.push("Password Required")
      !this.$v.pendingUserEdit.password.minLength &&
        errors.push("Password must be at least 12 characters")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    confirmPasswordErrors() {
      const errors = []
      if (!this.$v.pendingUserEdit.confirmPassword.$dirty) return errors
      !this.$v.pendingUserEdit.confirmPassword.sameAsPassword &&
        errors.push("Passwords do not match")
      return errors
    },
    ...mapState("user", ["currentUser"]),
  },

  methods: {
    // @vuese
    // When a user clicks NO in any dialog box,
    // sets the pendingUserEdit variable
    // back to the original user
    // and removes the edit dialog box
    stopPendingEdit() {
      this.pendingUserEdit = _.cloneDeep(this.currentUser)
      this.editDialog = false
      this.usernameDialog = false
      this.passwordDialog = false
    },

    // @vuese
    // Saves any changes to the user on the backend.
    // Displays a snackbar before logging the user out.
    async updateUser() {
      await this.$store
        .dispatch("user/update", this.pendingUserEdit)
        .then(() => {
          this.editDialog = false
          this.editSnackbar = true
          setTimeout(() => {
            localStorage.clear(),
              this.$store.dispatch("user/logout"),
              this.$router.push({ name: "login" })
          }, 5000)
        })
    },

    // @vuese
    // Saves any changes to the username on the backend.
    // Displays a snackbar before logging the user out, showing the new username.
    async updateUsername() {
      this.$v.$touch()
      if (!this.$v.$invalid) {
        await this.$store
          .dispatch("user/updateUsername", this.pendingUserEdit)
          .then(() => {
            this.usernameDialog = false
            this.usernameSnackbar = true
            setTimeout(() => {
              localStorage.clear(),
                this.$store.dispatch("user/logout"),
                this.$router.push({ name: "login" })
            }, 5000)
          })
      }
    },

    // @vuese
    // Saves any changes to the password on the backend.
    // Displays a snackbar before logging the user out.
    async updatePassword() {
      this.$v.$touch()
      if (!this.$v.$invalid) {
        await this.$store
          .dispatch("user/updatePassword", this.pendingUserEdit)
          .then(() => {
            this.passwordDialog = false
            this.passwordSnackbar = true
            setTimeout(() => {
              localStorage.clear(),
                this.$store.dispatch("user/logout"),
                this.$router.push({ name: "login" })
            }, 5000)
          })
      }
    },
  },
  validations: {
    pendingUserEdit: {
      username: {
        required: requiredIf(function () {
          this.changedUsername
        }),
        minLength: minLength(2),
      },
      password: {
        required: requiredIf(function () {
          this.changedPassword
        }),
        minLength: minLength(12),
      },
      confirmPassword: {
        required: requiredIf(function () {
          this.changedPassword
        }),
        sameAsPassword: sameAs("password"),
      },
    },
  },
}
</script>
