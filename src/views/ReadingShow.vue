<template>
  <v-container>
    <v-card>
      <v-card-title class="headline"
        >Selected Test Results - {{ reading.date }}</v-card-title
      >
      <ChemicalsTable :chemicals="reading.values" :readonly="true" />
    </v-card>
  </v-container>
</template>

<script>
// @ is an alias to /src
import ChemicalsTable from "@/components/ChemicalsTable.vue";
import { mapGetters, mapState } from "vuex";
import * as _ from "lodash";

export default {
  name: "ReadingShow",
  props: {
    reading: {
      type: Object,
      required: true
    }
  },
  created() {
    //this.$store.dispatch("fetchPoolHistoryPaginate", {page: this.page, perPage: this.itemsPerPage});
    this.$store.dispatch("fetchPoolHistory");
  },
  components: {
    ChemicalsTable
  },
  computed: {
    ...mapGetters(["getReading"]),
    ...mapState(["poolHistory"])
  }
};
</script>
