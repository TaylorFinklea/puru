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
          <!-- {{ currentUser.username.toUpperCase() }} - Latest Reading -->
          {{ currentUser.username.toUpperCase() }}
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
      <v-card-text class="title py-0 text--primary" v-if="lastPoolReading"
        >{{ lastPoolReading.pool.name }} | {{ formattedDate }}</v-card-text
      >
      <!-- Reading temperature -->
      <v-card-text
        class="subtitle-1 text--primary"
        v-if="lastPoolReading.temperature"
        >Temperature {{ lastPoolReading.temperature }}°F</v-card-text
      >
      <!-- Lsi Report -->
      <LsiReport
        v-if="lastPoolReading.lsi.value"
        :value="lastPoolReading.lsi.value"
      />
      <!-- Chemical Table -->
      <ChemicalsTable :chemicals="getLatestReading" :readonly="true" />

      <v-card-text class="mx-4" v-if="lastPoolReading.notes">
        <v-icon>mdi-pencil</v-icon>
        {{ lastPoolReading.notes }}
      </v-card-text>

      <!-- NEW GAUGES -->
      <!-- <ChemicalsGauges :chemicals="getLatestReading" /> -->
    </v-card>
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import { mapState, mapGetters } from "vuex"
import ChemicalsTable from "@/components/ChemicalsTable.vue"
// import ChemicalsGauges from "@/components/ChemicalsGauges.vue"
import LsiReport from "@/components/LsiReport.vue"
import moment from "moment"

// @group Views
// Default page, shows the latest reading results for the current pool.
// `Vuex Store - pool/getLatestReading`
export default {
  name: "Home",
  components: {
    ChemicalsTable,
    // ChemicalsGauges,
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

    ...mapState("user", ["currentUser"]),
    ...mapGetters("pool", ["getLatestReading"]),
  },
}
</script>
