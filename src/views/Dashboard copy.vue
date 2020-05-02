<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Dashboard</v-card-title>
      <v-row>
        <v-col cols="6"></v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
// @ is an alias to /src
import Vue from "vue";
import { mapState } from "vuex";

export default {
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
    chlorineRange() {
      return this.getChemicalRange("chlorine");
    },
    ...mapState(["poolHistory", "totalHistory", "perPage", "chemicalConstants"])
  },
  methods: {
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
};
</script>
