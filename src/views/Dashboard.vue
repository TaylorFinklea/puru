<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Dashboard</v-card-title>
      <v-row>
        <v-col
          cols="12"
          md="6"
          v-for="chemical in chemicalHistory"
          :key="chemical.abb"
        >
          <v-card>
            <GraphLine :chemical="chemical" />
          </v-card>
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
import GraphLine from "@/components/GraphLine.vue";

export default Vue.extend({
  name: "Dashboard",
  components: {
    GraphLine
  },
  data() {
    return {
      limit: 1
    };
  },
  created() {
    this.$store.dispatch("fetchPoolHistory", { limit: this.limit });
  },
  computed: {
    chemicalHistory() {
      const chems = {};
      for (const chemical of _.keys(this.chemicalConstants)) {
        // Check if all entries are not null
        if (
          !this.getChemicalHistory(chemical).values.every(
            element => element === null
          )
        ) {
          chems[chemical] = this.getChemicalHistory(chemical);
        }
      }
      return chems;
    },
    ...mapState(["poolHistory", "totalHistory", "perPage", "chemicalConstants"])
  },
  methods: {
    getChemicalHistory(chemical) {
      const values = _.map(this.poolHistory, `values.${chemical}.value`);
      const dates = _.map(this.poolHistory, `date`);
      //const series = _.zipWith(dates, values, (x, y) => ({ x, y }));
      const series = [];
      for (const i in values) {
        series.push({ x: dates[i], y: values[i] });
      }
      return {
        values: values,
        dates: dates,
        constants: this.chemicalConstants[chemical],
        series: series,
        name: chemical
      };
    }
  }
});
</script>
