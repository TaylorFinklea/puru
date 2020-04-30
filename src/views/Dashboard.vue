<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Dashboard</v-card-title>
      <ejs-lineargauge></ejs-lineargauge>
    </v-card>
  </v-container>
</template>

<script>
// @ is an alias to /src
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
    ...mapState(["poolHistory", "totalHistory", "perPage"])
  }
};
</script>
