<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Latest Test Results</v-card-title>
      <v-card-subtitle class="title"
        >My Pool | {{ formattedDate }}</v-card-subtitle
      >
      <v-card-text class="subtitle-1" v-if="lastPoolReading.temperature"
        >Temperature {{ lastPoolReading.temperature }}°F</v-card-text
      >
      <ChemicalsTable :chemicals="getLatestReading" :readonly="true" />
    </v-card>
    <v-btn
      :to="{ name: 'reading-create' }"
      class="mx-auto mb-10"
      color="secondary"
      dark
      absolute
      bottom
      right
      fab
    >
      <v-icon>mdi-plus</v-icon>
    </v-btn>
  </v-container>
</template>

<script>
// @ is an alias to /src
import { mapState, mapGetters } from "vuex";
import ChemicalsTable from "@/components/ChemicalsTable.vue";
import moment from "moment";

export default {
  name: "Home",
  components: {
    ChemicalsTable
  },
  created() {
    this.$store.dispatch("fetchLastPoolReading");
  },
  computed: {
    formattedDate() {
      return moment(this.lastPoolReading.date, "ddd, MMM Do YYYY").format(
        "ddd, MMM Do YYYY"
      );
    },
    ...mapGetters(["getLatestReading"]),
    ...mapState(["lastPoolReading"])
  }
};
</script>
