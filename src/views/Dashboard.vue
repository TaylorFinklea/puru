<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Dashboard</v-card-title>
      <v-row>
        <v-col
          v-for="chemical in chemicalHistory"
          :key="`${chemical.name}-const`"
          cols="6"
        >
          <v-card-title>{{ chemical.name }}</v-card-title>
          <v-sparkline :value="chemical.values"></v-sparkline>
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

export default {
  name: "Dashboard",
  data() {
    return {
      page: 1,
      perPage: 10
    };
  },
  created() {
    this.$store.dispatch("fetchPoolHistory", {
      perPage: this.perPage,
      page: this.page
    });
  },
  computed: {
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
    }
  }
};
</script>
