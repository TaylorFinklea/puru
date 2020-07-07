<template>
  <v-container>
    <v-card>
      <!-- Row for title and card actions -->
      <v-row>
        <!-- Username Column -->
        <v-col cols="12" sm="4">
          <!-- Title -->
          <v-card-title class="title py-0">
            <!-- Green when current user -->
            <v-icon
              left
              :color="pendingUserEdit.sessionToken ? 'green' : 'red'"
            >
              {{
                user.sessionToken
                  ? "mdi-account-circle"
                  : "mdi-account-circle-outline"
              }}
            </v-icon>
            <!-- Username -->
            {{ pendingUserEdit.username }}
          </v-card-title>
        </v-col>

        <!-- Card Actions Column -->
        <v-col cols="12" sm="8">
          <!-- Justify buttons to the end of the column -->
          <v-card-actions class="d-flex justify-end">
            <!-- Disable -->
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  :disabled="pendingUserEdit.objectId === currentUser.objectId"
                  v-on="on"
                  class="ml-3"
                  @click.stop="disableDialog = true"
                >
                  <v-icon>
                    {{
                      pendingUserEdit.Privs.isDisabled
                        ? "mdi-account-cancel"
                        : "mdi-account-check"
                    }}
                  </v-icon>
                </v-btn>
              </template>
              <!-- Tooltip text -->
              <span>
                {{
                  pendingUserEdit.Privs.isDisabled
                    ? "Enable User"
                    : "Disable User"
                }}
              </span>
            </v-tooltip>

            <!-- Admin -->
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  :disabled="pendingUserEdit.objectId === currentUser.objectId"
                  v-on="on"
                  class="ml-3"
                  @click.stop="adminDialog = true"
                >
                  <v-icon
                    :color="
                      pendingUserEdit.Privs.isAdmin
                        ? 'green darken-1'
                        : 'red darken-1'
                    "
                    >mdi-shield-key</v-icon
                  >
                </v-btn>
              </template>
              <!-- Tooltip text -->
              <span>
                {{
                  pendingUserEdit.Privs.isAdmin
                    ? "Revoke Admin Privileges"
                    : "Grant Admin Privileges"
                }}
              </span>
            </v-tooltip>

            <!-- Edit -->
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn v-on="on" class="ml-3" @click.stop="editDialog = true">
                  <v-icon>mdi-pencil</v-icon>
                </v-btn>
              </template>
              <!-- Tooltip text -->
              <span>Edit User</span>
            </v-tooltip>
          </v-card-actions>
        </v-col>
      </v-row>

      <!-- User Details -->

      <!-- User Type -->
      <v-card-text class="subtitle-1 py-0 text--primary">{{
        pendingUserEdit.Privs.isAdmin ? "Admin User" : "Standard User"
      }}</v-card-text>

      <!-- Name -->
      <v-card-text
        v-if="pendingUserEdit.Data.firstName || pendingUserEdit.Data.lastName"
        class="pt-0 text--primary"
      >
        {{ pendingUserEdit.Data.firstName }}
        {{ pendingUserEdit.Data.lastName }}
      </v-card-text>

      <!-- Localization -->
      <v-card-text class="pt-0 text--primary">
        <b>Units</b>
        -
        {{ pendingUserEdit.Settings.imperialUnits ? "Imperial" : "Metric" }}
      </v-card-text>
    </v-card>

    <!-- Dialog Windows for card actions-->

    <!-- Edit Dialog -->
    <v-dialog persistent v-model="editDialog" max-width="300">
      <v-card>
        <!-- Username Title -->
        <v-card-title class="headline">
          Edit
          {{ pendingUserEdit.username.toUpperCase() }}
        </v-card-title>
        <v-form ref="editUserForm" @submit.prevent="updateUser">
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
            <!-- Cancel -->
            <v-btn color="error" @click="stopPendingEdit()">CANCEL</v-btn>
            <v-spacer></v-spacer>
            <!-- Submit -->
            <v-btn color="primary" type="submit">SUBMIT</v-btn>
          </v-card-actions>
        </v-form>
      </v-card>
    </v-dialog>

    <!-- Admin Dialog -->
    <v-dialog v-model="adminDialog" max-width="300">
      <v-card>
        <!-- Username Title -->
        <v-card-title class="headline">
          {{ user.username.toUpperCase() }}
        </v-card-title>
        <!-- Card Text -->
        <v-card-text>
          {{
            pendingUserEdit.Privs.isAdmin
              ? "Revoke Admin privileges to this user?"
              : "Grant Admin privileges to this user?"
          }}
        </v-card-text>
        <!-- Actions -->
        <v-card-actions>
          <!-- YES -->
          <v-btn color="error" @click="toggleAdmin(user)">YES</v-btn>

          <v-spacer></v-spacer>

          <!-- NO -->
          <v-btn color="info" @click="adminDialog = false">NO</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Disable -->
    <v-dialog v-model="disableDialog" max-width="300">
      <v-card>
        <!-- Username Title -->
        <v-card-title class="headline">
          {{ user.username.toUpperCase() }}
        </v-card-title>
        <!-- Card Text -->
        <v-card-text>
          {{
            pendingUserEdit.Privs.isDisabled
              ? "Enable this user?"
              : "Disable this user?"
          }}
        </v-card-text>
        <!-- Actions -->
        <v-card-actions>
          <!-- YES -->
          <v-btn color="error" @click="toggleDisabled(user)">YES</v-btn>

          <v-spacer></v-spacer>

          <!-- NO -->
          <v-btn color="info" @click="disableDialog = false">NO</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>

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
  </v-dialog>-->
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"

import * as _ from "lodash"

// @group Components
// Displays settings for manager a user. Allows the user
// to be made an admin, disabled and edit basic information.
// Cannot perform sensitive actions such as password
// resets, username or email changes.
// `Vuex Store - "user/currentUser"`
export default {
  // User to be edited.
  props: {
    user: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      //@vuese
      // Defaults to blank object for user update,
      // Replaced with user to be edited when edit icon is clicked
      pendingUserEdit: { username: "", objectId: "" },

      // @vuese
      // Show the edit dialog box
      editDialog: false,

      // @vuese
      // Show the admin dialog box
      adminDialog: false,

      // @vuese
      // Show the disable dialog box
      disableDialog: false,

      // When true, the user will be deleted from the backend
      // confirmDelete: false,

      // Defaults to blank object for user deletion,
      // Replaced with user to be deleted when delete icon is clicked
      // pendingUserDelete: { username: "", objectId: "" },
    }
  },
  created() {
    // set the temp object to the passed in user and edit that
    this.pendingUserEdit = _.cloneDeep(this.user)
  },
  computed: {
    ...mapState("user", ["currentUser"]),
  },

  methods: {
    //@vuese
    // When a user clicks on button to make admin
    // toggles the admin and saves to backend
    // @arg User (`Object`) - user to toggle admin privileges
    async toggleAdmin(user) {
      this.pendingUserEdit.Privs.isAdmin = !this.pendingUserEdit.Privs.isAdmin
      await this.$store
        .dispatch("user/toggleAdmin", this.pendingUserEdit)
        .then(() => (this.adminDialog = false))
    },

    //@vuese
    // When a user clicks on button to disable user
    // toggles the disabled state and saves to backend
    // @arg User (`Object`) - user to toggle disabled state
    async toggleDisabled(user) {
      this.pendingUserEdit.Privs.isDisabled = !this.pendingUserEdit.Privs
        .isDisabled
      await this.$store
        .dispatch("user/toggleDisabled", this.pendingUserEdit)
        .then(() => (this.disableDialog = false))
    },

    // @vuese
    // When a user clicks NO in any dialog box,
    // sets the pendingUserEdit variable
    // back to the original user
    // and removes the edit dialog box
    stopPendingEdit() {
      this.pendingUserEdit = _.cloneDeep(this.user)
      this.editDialog = false
    },

    // @vuese
    // Saves any changes to the user on the backend.
    async updateUser() {
      await this.$store
        .dispatch("user/updateOther", this.pendingUserEdit)
        .then(() => (this.editDialog = false))
    },

    // When a user clicks on button to delete a pool,
    // sets the pendingPoolDelete
    // variable and shows the confirmDelete dialog box.
    // @arg Pool (`Object`) - pool pending deletion
    //pendingDelete(user) {
    //  this.pendingUserDelete = user
    //  this.confirmDelete = true
    //},

    // When a user clicks NO in the confirmDelete dialog box,
    // sets the pendingPoolDelete variable to a blank pool object
    // and removes the confirmDelete dialog box
    //stopPendingDelete() {
    //  this.pendingUserDelete = { username: "", objectId: "" }
    //  this.confirmDelete = false
    //},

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
