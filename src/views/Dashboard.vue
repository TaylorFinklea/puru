<template>
  <v-container>
    <v-card>
      <v-row>
        <v-col cols="12" md="9">
          <!-- Title for page -->
          <v-card-title class="headline"
            >{{ currentPool.name }} - Pool Dashboard</v-card-title
          >
        </v-col>
        <v-col cols="12" md="3">
          <!-- Allows user to select how many results to display on the graphs -->
          <v-select
            v-model.number="perPage"
            :items="perPageItems"
            @input="setPerPage"
            outlined
            dense
            filled
            class="pa-6 pt-0"
            label="Number of Results"
            placeholder="Number of Results"
            type="number"
          ></v-select>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="12" md="6">
          <v-card>
            <!-- LSI Graph -->
            <GraphLineLsi :lsi="lsiHistory" />
          </v-card>
        </v-col>
        <v-col cols="12" md="6">
          <v-card>
            <!-- Temperature Graph -->
            <GraphLineTemperature :temperature="temperatureHistory" />
          </v-card>
        </v-col>
        <!-- Create a row for each chemical that has history -->
        <v-col
          cols="12"
          md="6"
          v-for="chemical in chemicalHistory"
          :key="chemical.name + perPage"
        >
          <v-card>
            <!-- Chemical Graph -->
            <GraphLineChemical :chemical="chemical" />
          </v-card>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"
import * as _ from "lodash"
import GraphLineChemical from "@/components/GraphLineChemical.vue"
import GraphLineTemperature from "@/components/GraphLineTemperature.vue"
import GraphLineLsi from "@/components/GraphLineLsi.vue"

// @group Views
// Renders a dashboard of graphs to display trends of chemicals, lsi and temperature
// `Vuex Store - pool/poolHistory, pool/totalHistory, pool/chemicalConstants, pool/currentPool `
export default {
  name: "Dashboard",
  components: {
    GraphLineChemical,
    GraphLineTemperature,
    GraphLineLsi,
  },
  data() {
    return {
      // @vuese
      // The number of results to retreive and display in the graphs
      perPage: 10,
    }
  },
  created() {
    // If the user has selected a perPage amount, load it from local storage
    if (localStorage.getItem("dashPerPage"))
      this.perPage = Number(localStorage.getItem("dashPerPage"))

    // Start the loading bar
    this.$store.dispatch("loading/startLoading")

    // Fetch the pool history, using perPage to limit results
    // Always set to page 1, to retrieve last x results
    // Then stop loading bar
    this.$store
      .dispatch("pool/fetchPaginatedPoolHistory", {
        perPage: this.perPage,
        page: 1,
      })
      .then(this.$store.dispatch("loading/stopLoading"))
  },
  computed: {
    // @vuese
    // Generate the numbers that a user can select for number of results.
    // Returns an Array of numbers
    // @type Array
    perPageItems() {
      const items = []
      for (let i = 1; i <= 5; i++) {
        items.push(i * 5)
      }
      items.push(50)
      items.push(100)
      return items
    },

    // @vuese
    // Using getChemicalHistory, creates a series for each chemical to be used to make the chart series.
    // If there are no recorded entries, the chemical will not be added to the chemicalHistory.
    // Returns an Object of chemicals and their history.
    // @type Object
    chemicalHistory() {
      const chems = {}
      for (const chemical of _.keys(this.chemicalConstants)) {
        // Check if all entries are not null
        if (
          !this.getChemicalHistory(chemical).values.every(
            (element) => element === null
          )
        ) {
          chems[chemical] = this.getChemicalHistory(chemical)
        }
      }
      return chems
    },

    // @vuese
    // uses getTemperatureHistory to generate an Object of temperature history.
    // Returns an Object of temperature history.
    // @type Object
    temperatureHistory() {
      return this.getTemperatureHistory()
    },

    // @vuese
    // uses getLsiHistory to generate an Object of lsi history.
    // Returns an Object of lsi history.
    // @type Object
    lsiHistory() {
      return this.getLsiHistory()
    },
    ...mapState("pool", [
      "poolHistory",
      "totalHistory",
      "chemicalConstants",
      "currentPool",
    ]),
  },
  methods: {
    // @vuese
    // Sets the local storage dashPerPage to match what the user selects,
    // then fetches the pool history with the new value for perPage
    setPerPage() {
      localStorage.setItem("dashPerPage", this.perPage)
      this.$store.dispatch("pool/fetchPaginatedPoolHistory", {
        perPage: this.perPage,
        page: 1,
      })
      //this.$forceUpdate()
    },

    // @vuese
    // For every temperature in the pool history, creates a series to be used to make the chart series.
    // Returns an Object of temperature history.
    // @type Object
    getTemperatureHistory() {
      const dates = _.map(this.poolHistory, `date`)
      const temperatures = _.map(this.poolHistory, `temperature`)
      // tempSeries is used by Apex Charts, must be in this format for blank entries to show correctly
      const tempSeries = []
      for (const t in temperatures) {
        if (!temperatures[t]) {
          tempSeries.push({ x: dates[t], y: null })
        } else {
          tempSeries.push({ x: dates[t], y: temperatures[t] })
        }
      }
      return {
        dates: dates,
        tempSeries: tempSeries,
      }
    },

    // @vuese
    // For every lsi in the pool history, creates a series to be used to make the chart series.
    // Returns an Object of lsi history.
    // @type Object
    getLsiHistory() {
      const dates = _.map(this.poolHistory, `date`)
      const lsi = _.map(this.poolHistory, `lsi.value`)
      // lsiSeries is used by Apex Charts, must be in this format for blank entries to show correctly
      const lsiSeries = []
      for (const l in lsi) {
        if (!lsi[l]) {
          lsiSeries.push({ x: dates[l], y: null })
        } else {
          lsiSeries.push({ x: dates[l], y: lsi[l] })
        }
      }
      return {
        dates: dates,
        lsiSeries: lsiSeries,
      }
    },

    // @vuese
    // For the passed in chemical, creates a series from pool history
    // Returns an Object of chemical history.
    // @type Object
    // @arg Chemical `(String)` - Name of the chemical
    getChemicalHistory(chemical) {
      const values = _.map(this.poolHistory, `values.${chemical}.value`)
      const dates = _.map(this.poolHistory, `date`)

      // series is used by Apex Charts, must be in this format for blank entries to show correctly
      const series = []
      for (const i in values) {
        series.push({ x: dates[i], y: values[i] })
      }
      return {
        values: values,
        dates: dates,
        constants: this.chemicalConstants[chemical],
        series: series,
        name: chemical,
      }
    },
  },
}
</script>
