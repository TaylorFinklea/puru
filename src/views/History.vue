<template>
  <v-card>
    <v-row>
      <v-col cols="12" md="9">
        <!-- Shows name of the selected pool -->
        <v-card-title class="headline"
          >{{ currentPool.name }} - History</v-card-title
        >
      </v-col>
      <!-- Allows user to select the number of results per page -->
      <v-col cols="12" md="3">
        <v-select
          v-model.number="perPage"
          :items="perPageItems"
          @input="setPerPage"
          outlined
          dense
          filled
          class="pa-6 pt-0"
          label="Items per page"
          type="number"
        ></v-select>
      </v-col>
    </v-row>
    <!-- Display the data table for the current page and number of results per page -->
    <!-- For larger screens -->
    <!-- All of the following template sections are to insert chits instead of numbers-->
    <!-- For chemical and LSI values -->
    <v-data-table
      :headers="headers"
      :items="poolHistory"
      :items-per-page="perPage"
      :page.sync="page"
      hide-default-footer
      class="elevation-1 hidden-sm-and-down"
      :sort-by="['date']"
      :sort-desc="[true]"
      @click:row="clickReading"
      @page-count="pageCount = perPage"
    >
      <template v-slot:item.lsi.value="{ item, value }">
        <v-chip v-if="value" light :color="getColor(value)">
          <b>{{ value }}</b>
        </v-chip>
      </template>
      <template v-slot:item.values.chlorine.value="{ item, value }">
        <v-chip
          v-if="value"
          :color="
            getChemicalColor(value, chemicalConstants.chlorine.targetRange)
          "
          light
        >
          <b>{{ value }}</b>
        </v-chip>
      </template>
      <template v-slot:item.values.combinedChlorine.value="{ item, value }">
        <v-chip
          v-if="value"
          :color="
            getChemicalColor(
              value,
              chemicalConstants.combinedChlorine.targetRange
            )
          "
          light
        >
          <b>{{ value }}</b>
        </v-chip>
      </template>
      <template v-slot:item.values.ph.value="{ item, value }">
        <v-chip
          v-if="value"
          :color="getChemicalColor(value, chemicalConstants.ph.targetRange)"
          light
        >
          <b>{{ value }}</b>
        </v-chip>
      </template>
      <template v-slot:item.values.cyanuric.value="{ item, value }">
        <v-chip
          v-if="value"
          :color="
            getChemicalColor(value, chemicalConstants.cyanuric.targetRange)
          "
          light
        >
          <b>{{ value }}</b>
        </v-chip>
      </template>
      <template v-slot:item.values.alkalinity.value="{ item, value }">
        <v-chip
          v-if="value"
          :color="
            getChemicalColor(value, chemicalConstants.alkalinity.targetRange)
          "
          light
        >
          <b>{{ value }}</b>
        </v-chip>
      </template>
      <template v-slot:item.values.calciumHardness.value="{ item, value }">
        <v-chip
          v-if="value"
          :color="
            getChemicalColor(
              value,
              chemicalConstants.calciumHardness.targetRange
            )
          "
          light
        >
          <b>{{ value }}</b>
        </v-chip>
      </template>
      <template v-slot:item.values.sodium.value="{ item, value }">
        <v-chip
          v-if="value"
          :color="getChemicalColor(value, chemicalConstants.sodium.targetRange)"
          light
        >
          <b>{{ value }}</b>
        </v-chip>
      </template>
      <template v-slot:item.values.tds.value="{ item, value }">
        <v-chip
          v-if="value"
          :color="getChemicalColor(value, chemicalConstants.tds.targetRange)"
          light
        >
          <b>{{ value }}</b>
        </v-chip>
      </template>
    </v-data-table>

    <!-- Display the data table for the current page and number of results per page -->
    <!-- For smaller screens -->
    <!-- The following template section is to insert chits instead of numbers-->
    <!-- LSI values -->
    <v-data-table
      :headers="smallHeaders"
      :items="poolHistory"
      :page.sync="page"
      :items-per-page="perPage"
      hide-default-footer
      class="elevation-1 hidden-md-and-up"
      :sort-by="['date']"
      :sort-desc="[true]"
      @click:row="clickReading"
      @page-count="pageCount = perPage"
    >
      <template v-slot:item.lsi.value="{ item, value }">
        <v-chip v-if="value" light :color="getColor(value)">
          <b>{{ value }}</b>
        </v-chip>
      </template>
    </v-data-table>
    <v-pagination
      class="pt-6"
      v-model="page"
      :length="pages"
      @input="setPage"
      circle
      total-visible="7"
    ></v-pagination>
    <v-row>
      <v-col lg="10" md="9" sm="8" cols="12" class="hidden-xs-and-down"></v-col>
      <v-col lg="2" md="3" sm="4" cols="12"></v-col>
    </v-row>
  </v-card>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"

// @group Views
// Displays a table of reading history for the current pool.
// When a row is selected, ReadingShow is opened for that entry.
// `Vuex Store - pool/poolHistory, pool/totalHistory, pool/chemicalConstants, pool/currentPool `
export default {
  data() {
    return {
      // @vuese
      // Headers to display in the table.
      // For larger screens.
      headers: [
        { text: "Pool", align: "start", value: "pool.name" },
        { text: "Date", align: "start", value: "date" },
        { text: "°F", align: "start", value: "temperature" },
        { text: "LSI", align: "start", value: "lsi.value" },
        { text: "FAC", value: "values.chlorine.value" },
        { text: "CC", value: "values.combinedChlorine.value" },
        { text: "pH", value: "values.ph.value" },
        { text: "CYA", value: "values.cyanuric.value" },
        { text: "ALK", value: "values.alkalinity.value" },
        { text: "CA", value: "values.calciumHardness.value" },
        { text: "NA", value: "values.sodium.value" },
        { text: "TDS", value: "values.tds.value" },
      ],

      // @vuese
      // Headers to display in the table.
      // For smaller screens.
      smallHeaders: [
        { text: "Pool", align: "start", value: "pool.name" },
        { text: "Date", align: "start", value: "date" },
        { text: "°F", align: "start", value: "temperature" },
        { text: "LSI", align: "start", value: "lsi.value" },
      ],

      // @vuese
      // How many results to display per page
      perPage: 5,

      // @vuese
      // The current page
      page: 1,

      // @vuese
      // Colors used for LSI chit
      gradients: [
        "deep-orange darken-1",
        "orange darken-1",
        "amber darken-1",
        "yellow darken-1",
        "lime darken-1",
        "light-green darken-1",
        "green darken-1",
        "teal darken-1",
        "cyan darken-1",
        "light-blue darken-1",
        "blue darken-1",
        "indigo darken-1",
        "deep-purple darken-1",
      ],
    }
  },
  created() {
    // If the user has selected a perPage value, set the local storage
    if (localStorage.getItem("histPerPage"))
      this.perPage = Number(localStorage.getItem("histPerPage"))
    // If the user has changed pages, set the local storage
    if (localStorage.getItem("histPage"))
      this.page = Number(localStorage.getItem("histPage"))
    // Fetch pool history for the current page and for the amount per page
    this.$store.dispatch("pool/fetchPaginatedPoolHistory", {
      page: this.page,
      perPage: this.perPage,
    })
  },
  computed: {
    // @vuese
    // Returns the total number of pages, rounded up
    pages() {
      return Math.ceil(this.totalHistory / this.perPage)
    },

    // @vuese
    // Generate the numbers that a user can select for number of results.
    // Returns an Array of numbers
    // @type Array
    perPageItems() {
      const items = []
      for (let i = 1; i <= 5; i++) {
        items.push(i * 5)
      }
      return items
    },

    ...mapState("pool", [
      "poolHistory",
      "chemicalConstants",
      "currentPool",
      "totalHistory",
    ]),
  },
  methods: {
    // @vuese
    // Sets the local storage histPerPage to match what the user selects,
    // then fetches the pool history with the new value for perPage
    setPerPage() {
      localStorage.setItem("histPerPage", parseInt(this.perPage))
      this.$store.dispatch("pool/fetchPaginatedPoolHistory", {
        perPage: this.perPage,
        page: this.page,
      })
    },

    // @vuese
    // Sets the local storage histPage to match what the user selects,
    // then fetches the pool history with the new value for page
    setPage() {
      localStorage.setItem("histPage", parseInt(this.page))
      this.$store.dispatch("pool/fetchPaginatedPoolHistory", {
        perPage: this.perPage,
        page: this.page,
      })
    },

    // @vuese
    // When a user clicks on a row, they are redirected to the Reading Show page for that reading
    clickReading(event) {
      this.$router.push({
        name: "reading-show",
        params: { objectId: String(event.objectId) },
      })
    },

    // @vuese
    // Returns the color for the LSI chit.
    // The first value up to 'green darken-1' is for various corosive levels
    // Green darken-1 is perfectly balanced
    // 'green darken-1' to the last is for various levels of balanced then scale forming.
    // Bascially, deep orange is most corosive, and deep purple is most scale forming.
    // @arg Value `(Number)` - the lsi value
    // @type String
    getColor(value) {
      if (value < -0.5) return this.gradients[0]
      else if (value < -0.4) return this.gradients[1]
      else if (value < -0.3) return this.gradients[2]
      else if (value < -0.2) return this.gradients[3]
      else if (value < -0.1) return this.gradients[4]
      else if (value < 0) return this.gradients[5]
      else if (value < 0.3) return this.gradients[6]
      else if (value < 0.35) return this.gradients[7]
      else if (value < 0.4) return this.gradients[8]
      else if (value < 0.45) return this.gradients[9]
      else if (value < 0.5) return this.gradients[10]
      else if (value < 0.55) return this.gradients[11]
      else return this.gradients[12]
    },

    // @vuese
    // Returns the color to be used for chemical chit
    getChemicalColor(value, range) {
      if (value < range[0]) return "red lighten-1"
      else if (value > range[1]) return "red lighten-1"
      else return "green accent-3"
    },
  },
}
</script>
