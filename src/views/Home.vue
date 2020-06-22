<template>
  <v-container>
    <!-- New Reading button displayed at bottom right of screen -->
    <v-btn
      :to="{ name: 'reading-create' }"
      color="secondary"
      dark
      fab
      fixed
      bottom
      right
    >
      <v-icon>mdi-plus</v-icon>
    </v-btn>

    <!-- Reading Card -->
    <v-card>
      <v-container class="d-flex justify-space-between pa-0">
        <!-- Display the user's name -->
        <v-card-title class="d-flex headline pb-0">
          <b>{{ currentUser.username.toUpperCase() }}</b> - Latest Reading
        </v-card-title>
        <!-- Buttons for Edit and Report -->
        <v-card-actions class="d-flex">
          <!-- Edit Reading -->
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-btn
                v-on="on"
                :to="{
                  name: 'reading-edit',
                  params: { objectId: lastPoolReading.objectId },
                }"
                class="mr-4"
              >
                <!-- Icon for button -->
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
            </template>
            <!-- Text of the tooltip -->
            <span>Edit Reading</span>
          </v-tooltip>

          <!-- Reading Report -->
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-btn
                v-on="on"
                :to="{
                  name: 'reading-report',
                  params: { objectId: lastPoolReading.objectId },
                }"
              >
                <!-- Icon for button -->
                <v-icon>mdi-file</v-icon>
              </v-btn>
            </template>
            <!-- Text of the tooltip -->
            <span>Report</span>
          </v-tooltip>
        </v-card-actions>
      </v-container>
      <!-- Pool name and date -->
      <v-card-subtitle class="title py-0" v-if="lastPoolReading"
        >{{ lastPoolReading.pool.name }} | {{ formattedDate }}</v-card-subtitle
      >
      <!-- Reading temperature -->
      <v-card-text class="subtitle-1" v-if="lastPoolReading.temperature"
        >Temperature {{ lastPoolReading.temperature }}°F</v-card-text
      >
      <!-- Lsi Report -->
      <LsiReport
        v-if="lastPoolReading.lsi.value"
        :value="lastPoolReading.lsi.value"
      />
      <!-- Chemical Table -->
      <ChemicalsTable :chemicals="getLatestReading" :readonly="true" />
    </v-card>
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import { mapGetters } from "vuex"
import ChemicalsTable from "@/components/ChemicalsTable.vue"
import LsiReport from "@/components/LsiReport.vue"
import moment from "moment"

// @group Views
// Default page, shows the latest reading results for the current pool.
// `Vuex Store - pool/getLatestReading`
export default {
  name: "Home",
  components: {
    ChemicalsTable,
    LsiReport,
  },
  props: {
    // The last reading for the current pool.
    lastPoolReading: {
      type: Object,
      required: true,
    },
  },
  computed: {
    // @vuese
    // Returns the date formatted to human readable
    // @type String
    formattedDate() {
      return moment(this.lastPoolReading.date).format("ddd, MMM Do YYYY")
    },

    // @vuese
    // Returns the user object of the logged in user.
    // @type Object
    currentUser() {
      if (localStorage.getItem("Parse/purucalc/currentUser"))
        return JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
      else return { username: "" }
    },
    ...mapGetters("pool", ["getLatestReading"]),
  },
}
</script>
