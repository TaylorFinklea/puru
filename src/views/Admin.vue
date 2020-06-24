<template>
  <v-container>
    <v-card v-for="user in allUsers" :key="user.username" class="pa-2 my-3">
      <v-card-title class="title">
        <v-icon left :color="user.sessionToken ? 'green' : 'red'">{{
          user.sessionToken
            ? "mdi-account-circle"
            : "mdi-account-circle-outline"
        }}</v-icon>
        {{ user.username }}
      </v-card-title>
      <v-card-subtitle class="subtitle-1">{{
        user.isAdmin ? "Admin User" : "Standard User"
      }}</v-card-subtitle>
      <v-card-text v-if="user.firstName || user.lastName"
        >{{ user.firstName }} {{ user.lastName }}</v-card-text
      >
      <v-card-text>{{
        user.imperialUnits ? "Imperial Units" : "Metric Units"
      }}</v-card-text>
      <!-- Edit -->
      <v-tooltip bottom>
        <template v-slot:activator="{ on }">
          <v-btn v-on="on" class="mr-4" @click.stop="pendingEdit(user)">
            <v-icon>mdi-pencil</v-icon>
          </v-btn>
        </template>
        <!-- Tooltip text -->
        <span>Edit User</span>
      </v-tooltip>
    </v-card>

    <v-dialog persistent v-model="editDialog" max-width="300">
      <v-card>
        <v-card-title class="headline">
          Edit
          {{ pendingUserEdit.username.toUpperCase() }}
        </v-card-title>

        <v-card-actions>
          <v-btn color="error" @click="updateUser()">YES</v-btn>
          <v-spacer></v-spacer>
          <v-btn color="info" @click="stopPendingEdit()">NO</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete -->
    <!-- <v-dialog v-model="confirmDelete" max-width="300">
      <v-card>
        <v-card-title class="headline">
          Delete
          {{ user.username.toUpperCase() }}?
        </v-card-title>
        <v-card-text>
          Are you sure that you want to delete
          <b>{{ user.username.toUpperCase() }}</b
          >?
        </v-card-text>
        <v-card-actions>
          <v-btn
            color="error"
            @click="deletePool(pendingPoolDelete.objectId)"
            >YES</v-btn
          >
          <v-spacer></v-spacer>
          <v-btn color="info" @click="stopPendingDelete()">NO</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog> -->
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"
import { required, email, sameAs, minLength } from "vuelidate/lib/validators"

export default {
  name: "Admin",
  data() {
    return {
      //@vuese
      // When true, the user will be deleted from the backend
      confirmDelete: false,

      //@vuese
      // Defaults to blank object for user deletion,
      // Replaced with user to be deleted when delete icon is clicked
      pendingUserDelete: { username: "", objectId: "" },

      //@vuese
      // Defaults to blank object for user update,
      // Replaced with user to be edited when edit icon is clicked
      pendingUserEdit: { username: "", objectId: "" },

      editDialog: false,
    }
  },
  created() {
    this.$store.dispatch("user/fetchAllUsers")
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
    ...mapState("user", ["allUsers"]),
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
  methods: {
    //@vuese
    // When a user clicks on button to delete a pool,
    // sets the pendingPoolDelete
    // variable and shows the confirmDelete dialog box.
    // @arg Pool (`Object`) - pool pending deletion
    pendingEdit(user) {
      this.pendingUserEdit = user
      this.editDialog = true
    },

    // @vuese
    // When a user clicks NO in the confirmDelete dialog box,
    // sets the pendingPoolDelete variable to a blank pool object
    // and removes the confirmDelete dialog box
    stopPendingEdit() {
      this.pendingUserEdit = { username: "", objectId: "" }
      this.editDialog = false
    },

    updateUser() {
      //  this.$store.dispatch("user/deleteUser", objectId)
      return null
    },

    //@vuese
    // When a user clicks on button to delete a pool,
    // sets the pendingPoolDelete
    // variable and shows the confirmDelete dialog box.
    // @arg Pool (`Object`) - pool pending deletion
    //pendingDelete(user) {
    //  this.pendingUserDelete = user
    //  this.confirmDelete = true
    //},

    // @vuese
    // When a user clicks NO in the confirmDelete dialog box,
    // sets the pendingPoolDelete variable to a blank pool object
    // and removes the confirmDelete dialog box
    //stopPendingDelete() {
    //  this.pendingUserDelete = { username: "", objectId: "" }
    //  this.confirmDelete = false
    //},

    // @vuese
    // Deletes a pool from the backend. Fetches the pool history for the selected pool
    // and returns an error if there are readings associated with that pool.
    // Otherwise, it requests to delete the pool from the backend.
    // @arg ObjectId (`String`) - the object ID of the pool to be deleted
    //deleteUser(objectId) {
    //  this.$store.dispatch("user/deleteUser", objectId)
    //},
  },
}
</script>

<style></style>
