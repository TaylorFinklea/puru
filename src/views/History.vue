<template>
  <v-card>
    <v-card-title class="headline"
      >{{ currentPool.name }} - History</v-card-title
    >
    <v-data-table
      :headers="headers"
      :items="poolHistory"
      :items-per-page="itemsPerPage"
      class="elevation-1 hidden-sm-and-down"
      :sort-by="['date']"
      :sort-desc="[true]"
      @click:row="clickReading"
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
    <v-data-table
      :headers="smallHeaders"
      :items="poolHistory"
      :items-per-page="itemsPerPage"
      class="elevation-1 hidden-md-and-up"
      :sort-by="['date']"
      :sort-desc="[true]"
      @click:row="clickReading"
    >
      <template v-slot:item.lsi.value="{ item, value }">
        <v-chip v-if="value" light :color="getColor(value)">
          <b>{{ value }}</b>
        </v-chip>
      </template>
    </v-data-table>
  </v-card>
</template>
<script lang="ts">
import Vue from "vue"
import { mapState } from "vuex"

export default Vue.extend({
  data() {
    return {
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
        { text: "TDS", value: "values.tds.value" }
      ],
      smallHeaders: [
        { text: "Pool", align: "start", value: "pool.name" },
        { text: "Date", align: "start", value: "date" },
        { text: "°F", align: "start", value: "temperature" },
        { text: "LSI", align: "start", value: "lsi.value" }
      ],
      itemsPerPage: 5,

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
        "deep-purple darken-1"
      ]
    }
  },
  created() {
    //this.$store.dispatch("fetchPoolHistoryPaginate", {page: this.page, perPage: this.itemsPerPage});
    this.$store.dispatch("pool/fetchPoolHistory")
  },
  computed: {
    ...mapState("pool", ["poolHistory", "chemicalConstants", "currentPool"])
  },
  methods: {
    clickReading(event) {
      this.$router.push({
        name: "reading-show",
        params: { objectId: String(event.objectId) }
      })
    },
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
    getChemicalColor(value, range) {
      if (value < range[0]) return "red lighten-1"
      else if (value > range[1]) return "red lighten-1"
      else return "green accent-3"
    }
  }
})
</script>
