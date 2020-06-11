<template>
  <v-container>
    <v-card>
      <v-row>
        <v-col cols="12" md="9">
          <v-card-title class="headline"
            >{{ currentPool.name }} - Pool Dashboard</v-card-title
          >
        </v-col>
        <v-col cols="12" md="3">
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
            <GraphLineLsi :lsi="lsiHistory" />
          </v-card>
        </v-col>
        <v-col cols="12" md="6">
          <v-card>
            <GraphLineTemperature :temperature="temperatureHistory" />
          </v-card>
        </v-col>
        <v-col
          cols="12"
          md="6"
          v-for="chemical in chemicalHistory"
          :key="chemical.name + perPage"
        >
          <v-card>
            <GraphLineChemical :chemical="chemical" />
          </v-card>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
// @ is an alias to /src
import Vue from "vue"
import { mapState } from "vuex"
import * as _ from "lodash"
import GraphLineChemical from "@/components/GraphLineChemical.vue"
import GraphLineTemperature from "@/components/GraphLineTemperature.vue"
import GraphLineLsi from "@/components/GraphLineLsi.vue"

export default Vue.extend({
  name: "Dashboard",
  components: {
    GraphLineChemical,
    GraphLineTemperature,
    GraphLineLsi
  },
  data() {
    return {
      perPage: 10
    }
  },
  created() {
    if (localStorage.getItem("dashPerPage"))
      this.perPage = Number(localStorage.getItem("dashPerPage"))
    this.$store.dispatch("loading/startLoading")
    this.$store
      .dispatch("pool/fetchPaginatedPoolHistory", {
        perPage: this.perPage,
        page: 1
      })
      .then(this.$store.dispatch("loading/stopLoading"))
  },
  computed: {
    perPageItems() {
      const items = []
      for (let i = 1; i <= 5; i++) {
        items.push(i * 5)
      }
      items.push(50)
      items.push(100)
      return items
    },
    chemicalHistory() {
      const chems = {}
      for (const chemical of _.keys(this.chemicalConstants)) {
        // Check if all entries are not null
        if (
          !this.getChemicalHistory(chemical).values.every(
            element => element === null
          )
        ) {
          chems[chemical] = this.getChemicalHistory(chemical)
        }
      }
      return chems
    },
    temperatureHistory() {
      return this.getTemperatureHistory()
    },
    lsiHistory() {
      return this.getLsiHistory()
    },
    ...mapState("pool", [
      "poolHistory",
      "totalHistory",
      "chemicalConstants",
      "currentPool"
    ])
  },
  methods: {
    setPerPage() {
      localStorage.setItem("dashPerPage", this.perPage)
      this.$store.dispatch("pool/fetchPaginatedPoolHistory", {
        perPage: this.perPage,
        page: 1
      })
      //this.$forceUpdate()
    },
    getTemperatureHistory() {
      const dates = _.map(this.poolHistory, `date`)
      const temperatures = _.map(this.poolHistory, `temperature`)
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
        tempSeries: tempSeries
      }
    },
    getLsiHistory() {
      const dates = _.map(this.poolHistory, `date`)
      const lsi = _.map(this.poolHistory, `lsi.value`)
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
        lsiSeries: lsiSeries
      }
    },
    getChemicalHistory(chemical) {
      const values = _.map(this.poolHistory, `values.${chemical}.value`)
      const dates = _.map(this.poolHistory, `date`)
      const temperatures = _.map(this.poolHistory, `temperature`)
      //const series = _.zipWith(dates, values, (x, y) => ({ x, y }));
      const series = []
      const tempSeries = []
      for (const i in values) {
        series.push({ x: dates[i], y: values[i] })
      }
      for (const t in temperatures) {
        tempSeries.push({ x: dates[t], y: temperatures[t] })
      }
      return {
        values: values,
        dates: dates,
        constants: this.chemicalConstants[chemical],
        series: series,
        tempSeries: tempSeries,
        name: chemical
      }
    }
  }
})
</script>
