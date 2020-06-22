<template>
  <v-container>
    <v-card>
      <!-- This card is self explaintory -->
      <v-card-title class="headline"
        >{{ reading.pool.name }} - Reading Report</v-card-title
      >
      <v-card-subtitle class="title pb-0">{{ formattedDate }}</v-card-subtitle>
      <v-card-subtitle class="subtitle-2 py-0"
        >Pool Temperature - {{ reading.temperature }}°F</v-card-subtitle
      >
      <v-card-subtitle class="subtitle-2 py-0"
        >Volume - {{ reading.pool.gallons }} Gallons</v-card-subtitle
      >
      <v-container class="px-5 pb-5">
        <ChemicalReportCard
          v-for="read in recordedReadings"
          :key="read.name"
          :reading="read"
          :pool="reading.pool"
        />
      </v-container>
    </v-card>
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import ChemicalReportCard from "@/components/ChemicalReportCard.vue"
import * as _ from "lodash"
import moment from "moment"

// @group Views
// Report to show the values of each chemical and any adjustments that are needed.
// If a chemical is out of range, the ChemicalReportCard will suggest a correction.
// `Vuex Store - None`
export default {
  name: "ReadingReport",
  props: {
    // Reading to show in the report
    reading: {
      type: Object,
      required: true,
    },
  },
  components: {
    ChemicalReportCard,
  },
  computed: {
    // @vuese
    // Return all recarded readings
    recordedReadings() {
      return _.pickBy(this.reading.values, "recorded")
    },

    // @vuese
    // Return date in human readable format
    formattedDate() {
      return moment(this.reading.date).format("dddd, MMMM Do YYYY")
    },
  },
}
</script>
