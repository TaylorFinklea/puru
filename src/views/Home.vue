<template>
  <v-container>
    <v-card>
      <ChemicalsTable :chemicals="getLatestReading" />
    </v-card>
    <v-btn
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
import { mapGetters } from "vuex";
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
    ...mapGetters(["getLatestReading"])
  }
};
</script>
