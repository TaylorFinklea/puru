<template>
  <v-container>
    <!-- Create New Pool button -->
    <v-btn
      :to="{ name: 'pool-create' }"
      color="secondary"
      dark
      fab
      fixed
      bottom
      right
    >
      <v-icon>mdi-plus</v-icon>
    </v-btn>

    <!-- Select Current Pool dropdown -->
    <v-card class="pa-2">
      <v-card-title class="headline">
        <b>Pools</b>
      </v-card-title>
      <v-select
        class="mx-4"
        label="Selected Pool"
        placeholder="Select A Pool"
        required
        :items="pools"
        v-model="poolId"
        item-text="name"
        item-value="objectId"
        autocomplete
        @change="updateCurrentPool"
      ></v-select>
      <v-snackbar
        v-model="deleteSnackbar"
        color="error"
        multi-line
        top
        :timeout="10000"
      >
        {{ deleteError }}
        <v-btn dark text @click="deleteSnackbar = false">Close</v-btn>
      </v-snackbar>

      <!-- Generate a card for all pools, with edit and delete buttons -->
      <v-card
        v-for="pool in pools"
        color="primary"
        :key="pool.objectId"
        class="ma-4"
      >
        <v-container class="d-flex justify-space-between pa-0">
          <!-- Title -->
          <v-card-title class="d-flex headline">
            <b>{{ pool.name }}</b>
          </v-card-title>
          <!-- Card actions -->
          <v-card-actions class="d-flex">
            <!-- Edit -->
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn
                  v-on="on"
                  :to="{
                    name: 'pool-edit',
                    params: { objectId: pool.objectId },
                  }"
                  class="mr-4"
                >
                  <v-icon>mdi-pencil</v-icon>
                </v-btn>
              </template>
              <!-- Tooltip text -->
              <span>Edit Pool</span>
            </v-tooltip>
            <!-- Delete -->
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn v-on="on" class="mr-4" @click.stop="pendingDelete(pool)">
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </template>
              <!-- Tooltip text -->
              <span>Delete Pool</span>
            </v-tooltip>

            <!-- Pool Delete Dialog Box -->
            <v-dialog v-model="confirmDelete" max-width="300">
              <v-card>
                <v-card-title class="headline">
                  Delete
                  {{ pendingPoolDelete.name.toUpperCase() }}?
                </v-card-title>
                <v-card-text>
                  Are you sure that you want to delete
                  <b>{{ pendingPoolDelete.name.toUpperCase() }}</b
                  >?
                </v-card-text>
                <!-- Actions -->
                <v-card-actions>
                  <!-- YES -->
                  <v-btn
                    color="error"
                    @click="deletePool(pendingPoolDelete.objectId)"
                    >YES</v-btn
                  >
                  <v-spacer></v-spacer>
                  <!-- NO -->
                  <v-btn color="info" @click="stopPendingDelete()">NO</v-btn>
                </v-card-actions>
              </v-card>
            </v-dialog>
          </v-card-actions>
        </v-container>
      </v-card>
    </v-card>
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"

// @group Views
// Shows all pools assigned to the current user, with the option to edit, delete or create pools.
// Select the Current Pool from list of available pools.
// `Vuex Store - pool/pools, pool/poolHistory, pool/currentPool `
export default {
  data() {
    return {
      //@vuese
      // When true, the pool will be deleted from the backend
      confirmDelete: false,

      //@vuese
      // Defaults to blank object for pool deletion,
      // Replaced with pool to be deleted when delete icon is clicked
      pendingPoolDelete: { name: "", objectId: "" },

      //@vuese
      // ID of the selected current pool
      poolId: null,

      //@vuese
      // Error message when user tries to delete a pool with associated readings
      deleteError:
        "This pool has readings associated with it, delete or move readings to another pool",

      //@vuese
      // Show the Delete Snackbar
      deleteSnackbar: false,
    }
  },
  created() {
    // Featch all pools for current user, then set the local poolId to the current pool's objectId
    this.$store.dispatch("pool/fetchAllPools")
    this.poolId = this.currentPool.objectId
  },
  computed: {
    // @vuese
    ...mapState("pool", ["pools", "currentPool", "poolHistory"]),
  },
  methods: {
    //@vuese
    // When a user clicks on button to delete a pool,
    // sets the pendingPoolDelete
    // variable and shows the confirmDelete dialog box.
    // @arg Pool (`Object`) - pool pending deletion
    pendingDelete(pool) {
      this.pendingPoolDelete = pool
      this.confirmDelete = true
    },

    // @vuese
    // When a user clicks NO in the confirmDelete dialog box,
    // sets the pendingPoolDelete variable to a blank pool object
    // and removes the confirmDelete dialog box
    stopPendingDelete() {
      this.pendingPoolDelete = { name: "", objectId: "" }
      this.confirmDelete = false
    },

    // @vuese
    // Deletes a pool from the backend. Fetches the pool history for the selected pool
    // and returns an error if there are readings associated with that pool.
    // Otherwise, it requests to delete the pool from the backend.
    // @arg ObjectId (`String`) - the object ID of the pool to be deleted
    async deletePool(objectId) {
      const history = await this.$store.dispatch(
        "pool/fetchPoolHistory",
        objectId
      )
      if (history.length === 0) {
        await this.$store.dispatch("pool/deletePool", objectId)
        this.pendingPoolDelete = { name: "", objectId: "" }
        this.confirmDelete = false

        //this.$router.push({ name: "pool-show" })
      } else {
        this.pendingPoolDelete = { name: "", objectId: "" }
        this.confirmDelete = false
        this.deleteSnackbar = true
      }
    },

    // @vuese
    // Updates the current pool to the newly selected pool.
    updateCurrentPool() {
      this.$store.dispatch("pool/fetchPool", this.poolId)
    },
  },
}
</script>

<style></style>
