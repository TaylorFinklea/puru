<template>
  <v-container>
    <v-card>
      <v-container class="d-flex justify-space-between pa-0">
        <v-card-title class="d-flex headline pb-0"
          >Latest Test Results</v-card-title
        >
        <v-card-actions class="d-flex">
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-btn
                v-on="on"
                :to="{
                  name: 'reading-edit',
                  params: { objectId: lastPoolReading.objectId }
                }"
                class="mr-4"
              >
                <v-icon>mdi-pencil</v-icon>
              </v-btn>
            </template>
            <span>Edit Reading</span>
          </v-tooltip>

          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-btn
                v-on="on"
                :to="{
                  name: 'reading-report',
                  params: { objectId: lastPoolReading.objectId }
                }"
              >
                <v-icon>mdi-file</v-icon>
              </v-btn>
            </template>
            <span>Report</span>
          </v-tooltip>
        </v-card-actions>
      </v-container>
      <v-card-subtitle class="title py-0" v-if="lastPoolReading"
        >{{ currentPool.name }} | {{ formattedDate }}</v-card-subtitle
      >
      <v-card-text class="subtitle-1" v-if="lastPoolReading.temperature"
        >Temperature {{ lastPoolReading.temperature }}°F</v-card-text
      >
      <LsiReport
        v-if="lastPoolReading.lsi"
        :value="lastPoolReading.lsi.value"
        class="px-16"
      />

      <ChemicalsTable :chemicals="getLatestReading" :readonly="true" />
      <v-container class="d-flex align-end justify-end">
        <v-btn :to="{ name: 'reading-create' }" color="secondary" dark app fab>
          <v-icon>mdi-plus</v-icon>
        </v-btn>
      </v-container>
    </v-card>
  </v-container>
</template>

<script>
// @ is an alias to /src
import { mapState, mapGetters } from "vuex"
import ChemicalsTable from "@/components/ChemicalsTable.vue"
import LsiReport from "@/components/LsiReport.vue"
import moment from "moment"

export default {
  name: "Home",
  components: {
    ChemicalsTable,
    LsiReport
  },
  created() {
    this.$store.dispatch("pool/fetchLastPoolReading")
  },
  computed: {
    formattedDate() {
      return moment(this.lastPoolReading.date).format("ddd, MMM Do YYYY")
    },
    ...mapGetters("pool", ["getLatestReading"]),
    ...mapState("pool", ["lastPoolReading", "currentPool"]),
    ...mapState("user", ["currentUser"])
  }
}
</script>
