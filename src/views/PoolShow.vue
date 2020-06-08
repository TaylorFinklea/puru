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
      <v-card
        v-for="pool in pools"
        color="primary"
        :key="pool.objectId"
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
                    params: { objectId: pool.objectId }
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
                <v-btn
                  v-on="on"
                  class="mr-4"
                  @click.stop="confirmDelete = true"
                >
                  <v-icon>mdi-delete</v-icon>
                </v-btn>
              </template>
              <span>Delete Pool</span>
            </v-tooltip>
            <v-dialog v-model="confirmDelete" max-width="300">
              <v-card>
                <v-card-title class="headline"
                  >Delete {{ pool.name.toUpperCase() }}?</v-card-title
                >
                <v-card-text>
                  Are you sure that you want to delete
                  <b>{{ pool.name.toUpperCase() }}</b
                  >?
                </v-card-text>
                <v-card-actions>
                  <v-btn color="error" @click="deleteReading(pool.objectId)"
                    >YES</v-btn
                  >
                  <v-spacer></v-spacer>
                  <v-btn color="info" @click="confirmDelete = false">NO</v-btn>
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
export default Vue.extend({
  data() {
    return {
      confirmDelete: false,
      poolId: null
    }
  },
  created() {
    this.$store.dispatch("pool/fetchAllPools")
    this.poolId = this.currentPool.objectId
  },
  computed: {
    ...mapState("pool", ["pools", "currentPool"])
  },
  methods: {
    deleteReading(objectId) {
      this.$store.dispatch("pool/deletePool", objectId)
      this.$router.push("pool-show")
    },
    updateCurrentPool() {
      this.$store.dispatch("pool/fetchPool", this.poolId)
    }
  }
})
</script>

<style></style>
