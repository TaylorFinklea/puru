<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Dashboard</v-card-title>
      <v-row>
        <v-col cols="6">
          <apexchart
            width="500"
            type="bar"
            :options="chlorineOptions"
            :series="chlorineSeries"
          ></apexchart>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
// @ is an alias to /src
import Vue from "vue";
import { mapState } from "vuex";
import * as _ from "lodash";
import VueApexCharts from "vue-apexcharts";

Vue.use(VueApexCharts);

Vue.component("apexchart", VueApexCharts);

export default Vue.extend({
  name: "Dashboard",
  data() {
    return {
      page: 1
    };
  },
  created() {
    this.$store.dispatch("fetchPoolHistory", { page: this.page });
  },
  computed: {
    chlorineSeries() {
      return [
        { name: "chlorineSeries", data: this.chemicalHistory.chlorine.values }
      ];
    },
    chlorineOptions() {
      return {
        chart: {
          id: "apex-test"
        },
        xaxis: {
          categories: [
            "2020-04-04",
            "2020-04-07",
            "2020-04-18",
            "2020-04-26",
            "2020-05-01"
          ]
        }
      };
    },
    chlorineRange() {
      return this.getChemicalRange("chlorine");
    },
    chemicalHistory() {
      const chems = {};
      for (const chemical of _.keys(this.chemicalConstants)) {
        chems[chemical] = this.getChemicalHistory(chemical);
      }
      return chems;
    },
    ...mapState(["poolHistory", "totalHistory", "perPage", "chemicalConstants"])
  },
  methods: {
    getChemicalHistory(chemical) {
      return {
        values: _.map(this.poolHistory, `values.${chemical}.value`),
        name: chemical
      };
    },
    getChemicalRange(chemical) {
      const ranges = [
        {
          start: this.chemicalConstants[chemical].dataRange[0],
          end: this.chemicalConstants[chemical].targetRange[0],
          startWidth: 20,
          endWidth: 20
        },
        {
          start: this.chemicalConstants[chemical].targetRange[0],
          end: this.chemicalConstants[chemical].targetRange[1],
          startWidth: 20,
          endWidth: 20
        },
        {
          start: this.chemicalConstants[chemical].targetRange[1],
          end: this.chemicalConstants[chemical].dataRange[1],
          startWidth: 20,
          endWidth: 20
        }
      ];
      return ranges;
    }
  }
});
</script>
