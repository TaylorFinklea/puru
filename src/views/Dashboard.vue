<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Dashboard</v-card-title>
      <v-row>
        <v-col cols="6" v-for="chemical in chemicalHistory" :key="chemical.abb">
          <GraphLine :chemical="chemical" />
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
      page: 1
    };
  },
  created() {
    this.$store.dispatch("fetchPoolHistory", { page: this.page });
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
      return {
        values: _.map(this.poolHistory, `values.${chemical}.value`),
        dates: _.map(this.poolHistory, `date`),
        constants: this.chemicalConstants[chemical],
        name: chemical
      };
    }
  }
});
</script>
