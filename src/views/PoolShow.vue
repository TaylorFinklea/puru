<template>
  <v-container>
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
      <v-card
        v-for="pool in pools"
        color="primary"
        :key="`${pool.objectId}_${pendingPoolDelete.name}`"
        class="ma-4"
      >
        <v-container class="d-flex justify-space-between pa-0">
          <v-card-title class="d-flex headline">
            <b>{{ pool.name }}</b>
          </v-card-title>
          <v-card-actions class="d-flex">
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
              <span>Edit Pool</span>
            </v-tooltip>
            <v-tooltip bottom>
              <template v-slot:activator="{ on }">
                <v-btn v-on="on" class="mr-4" @click.stop="pendingDelete(pool)">
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </template>
              <span>Delete Pool</span>
            </v-tooltip>
            <v-dialog v-model="confirmDelete" max-width="300">
              <v-card>
                <v-card-title class="headline"
                  >Delete
                  {{ pendingPoolDelete.name.toUpperCase() }}?</v-card-title
                >
                <v-card-text>
                  Are you sure that you want to delete
                  <b>{{ pendingPoolDelete.name.toUpperCase() }}</b
                  >?
                </v-card-text>
                <v-card-actions>
                  <v-btn
                    color="error"
                    @click="deleteReading(pendingPoolDelete.objectId)"
                    >YES</v-btn
                  >
                  <v-spacer></v-spacer>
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
import Vue from "vue"
import { mapState } from "vuex"

// @group Views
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
    this.$store.dispatch("pool/fetchAllPools")
    this.poolId = this.currentPool.objectId
  },
  computed: {
    ...mapState("pool", ["pools", "currentPool", "poolHistory"]),
  },
  methods: {
    pendingDelete(pool) {
      this.pendingPoolDelete = pool
      this.confirmDelete = true
    },
    stopPendingDelete() {
      this.pendingPoolDelete = { name: "", objectId: "" }
      this.confirmDelete = false
    },
    async deleteReading(objectId) {
      const history = await this.$store.dispatch(
        "pool/fetchPoolHistory",
        objectId
      )
      if (history.length === 0) {
        await this.$store.dispatch("pool/deletePool", objectId)
        this.pendingPoolDelete = { name: "", objectId: "" }
        this.confirmDelete = false
        // NEED TO RERENDER COMPONENTS

        //this.$router.push({ name: "pool-show" })
      } else {
        this.pendingPoolDelete = { name: "", objectId: "" }
        this.confirmDelete = false
        this.deleteSnackbar = true
      }
    },
    updateCurrentPool() {
      this.$store.dispatch("pool/fetchPool", this.poolId)
    },
  },
}
</script>

<style></style>
