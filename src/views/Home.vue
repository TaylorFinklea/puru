<template>
  <v-container>
    <v-btn
      :to="{ name: 'reading-create' }"
      color="secondary"
      dark
      fab
      fixed
      bottom
      right
    >
      <v-icon>mdi-plus</v-icon>
    </v-btn>
    <v-card>
      <v-container class="d-flex justify-space-between pa-0">
        <v-card-title class="d-flex headline pb-0">
          <b>{{ currentUser.username.toUpperCase() }}</b> - Latest Reading
        </v-card-title>
        <v-card-actions class="d-flex">
          <v-tooltip bottom>
            <template v-slot:activator="{ on }">
              <v-btn
                v-on="on"
                :to="{
                  name: 'reading-edit',
                  params: { objectId: lastPoolReading.objectId },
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
                  params: { objectId: lastPoolReading.objectId },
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
        >{{ lastPoolReading.pool.name }} | {{ formattedDate }}</v-card-subtitle
      >
      <v-card-text class="subtitle-1" v-if="lastPoolReading.temperature"
        >Temperature {{ lastPoolReading.temperature }}°F</v-card-text
      >
      <LsiReport
        v-if="lastPoolReading.lsi.value"
        :value="lastPoolReading.lsi.value"
      />

      <ChemicalsTable :chemicals="getLatestReading" :readonly="true" />
    </v-card>
  </v-container>
</template>

<script lang="ts">
// @ is an alias to /src
import { mapGetters } from "vuex"
import ChemicalsTable from "@/components/ChemicalsTable.vue"
import LsiReport from "@/components/LsiReport.vue"
import moment from "moment"

//@group Views
export default {
  name: "Home",
  props: {
    // The last reading for the current pool
    lastPoolReading: {
      type: Object,
      required: true,
    },
  },
  components: {
    ChemicalsTable,
    LsiReport,
  },
  computed: {
    formattedDate() {
      return moment(this.lastPoolReading.date).format("ddd, MMM Do YYYY")
    },
    currentUser() {
      if (localStorage.getItem("Parse/purucalc/currentUser"))
        return JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
      else return { username: "" }
    },
    ...mapGetters("pool", ["getLatestReading"]),
  },
}
</script>
