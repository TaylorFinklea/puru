<template>
  <v-card>
    <v-data-table
      :headers="headers"
      :items="poolHistory"
      :items-per-page="itemsPerPage"
      class="elevation-1"
      :sort-by="['date']"
      :sort-desc="[true]"
      @click:row="clickReading"
    ></v-data-table>
  </v-card>
</template>
<script lang="ts">
import Vue from "vue";
import { mapState } from "vuex";

export default Vue.extend({
  data() {
    return {
      headers: [
        { text: "Pool", align: "start", value: "pool.name" },
        { text: "Date", align: "start", value: "date" },
        { text: "°F", align: "start", value: "temperature" },
        { text: "FAC", value: "values.chlorine.value" },
        { text: "CC", value: "values.combinedChlorine.value" },
        { text: "pH", value: "values.ph.value" },
        { text: "CYA", value: "values.cyanuric.value" },
        { text: "ALK", value: "values.alkalinity.value" },
        { text: "CA", value: "values.calciumHardness.value" },
        { text: "NA", value: "values.sodium.value" }
      ],
      itemsPerPage: 5
    };
  },
  created() {
    //this.$store.dispatch("fetchPoolHistoryPaginate", {page: this.page, perPage: this.itemsPerPage});
    this.$store.dispatch("fetchPoolHistory");
  },
  computed: {
    ...mapState(["poolHistory"])
  },
  methods: {
    clickReading(event) {
      this.$router.push({
        name: "reading-show",
        params: { objectId: String(event.objectId) }
      });
    }
  }
});
</script>
