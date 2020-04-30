<template>
  <v-container>
    <v-card>
      <v-card-title class="headline"
        >Latest Test Results - {{ lastPoolReading.date }}</v-card-title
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

export default {
  name: "Home",
  components: {
    ChemicalsTable
  },
  created() {
    this.$store.dispatch("fetchLastPoolReading");
  },
  computed: {
    ...mapGetters(["getLatestReading"]),
    ...mapState(["lastPoolReading"])
  }
};
</script>
