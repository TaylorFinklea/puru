<template>
  <v-container>
    <v-card>
      <v-card-title class="headline"
        >{{ currentPool.name }} - Reading Report</v-card-title
      >
      <v-card-subtitle class="title pb-0">{{ formattedDate }}</v-card-subtitle>
      <v-card-subtitle class="subtitle-2 py-0"
        >Pool Temperature - {{ reading.temperature }}°F</v-card-subtitle
      >
      <v-card-subtitle class="subtitle-2 py-0"
        >Volume - {{ currentPool.gallons }} Gallons</v-card-subtitle
      >
      <v-container class="px-5 pb-5">
        <ChemicalReportCard
          v-for="reading in recordedReadings"
          :key="reading.name"
          :reading="reading"
          :pool="currentPool"
        />
      </v-container>
    </v-card>
  </v-container>
</template>

<script lang="ts">
import Vue from "vue";
import ChemicalReportCard from "@/components/ChemicalReportCard.vue";
import { mapGetters, mapState } from "vuex";
import * as _ from "lodash";
import moment from "moment";

export default Vue.extend({
  name: "ReadingReport",
  props: {
    reading: {
      type: Object,
      required: true
    }
  },
  created() {
    this.$store.dispatch("fetchPool", this.reading.pool.objectId);
  },
  components: {
    ChemicalReportCard
  },
  computed: {
    recordedReadings() {
      return _.pickBy(this.reading.values, "recorded");
    },
    formattedDate() {
      return moment(this.reading.date).format("dddd, MMMM Do YYYY");
    },
    ...mapState(["currentPool"])
  }
});
</script>
