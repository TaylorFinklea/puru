<template>
  <v-card light :color="reading.colorSecondary" class="mb-5">
    <v-row>
      <v-col cols="12" sm="9" class="pt-0">
        <v-card-title class="headline">{{ reading.name }}</v-card-title>
        <v-card-subtitle class="py-0 black--text">
          {{ reading.abb }}
        </v-card-subtitle>
        <v-card-text class="subtitle-1 pt-0">
          <b>{{ reading.value }}</b>
          (Min: {{ reading.targetRange[0] }} Max: {{ reading.targetRange[1] }})
        </v-card-text>
      </v-col>
      <v-col cols="12" sm="3" class="pt-0 mt-0">
        <v-card
          tile
          flat
          :color="
            chemicalInRange(reading.value, reading.targetRange)
              ? 'green accent-3'
              : 'red lighten-1'
          "
        >
          <v-card-title
            class="title justify-center"
            v-if="chemicalInRange(reading.value, reading.targetRange)"
            >GOOD</v-card-title
          >
          <v-card-title
            class="title justify-center"
            v-if="!chemicalInRange(reading.value, reading.targetRange)"
          >
            {{
              chemicalLowOrHigh(reading.value, reading.targetRange)
                ? "LOW"
                : "HIGH"
            }}
          </v-card-title>
        </v-card>
      </v-col>
    </v-row>
    <v-container
      class="pa-0"
      v-if="
        !chemicalInRange(reading.value, reading.targetRange) ||
          reading.label === 'chlorine'
      "
    >
      <RecommendChemical :reading="reading" :pool="pool" />
    </v-container>
  </v-card>
</template>

<script lang="ts">
import Vue from "vue"
import RecommendChemical from "@/components/RecommendChemical.vue"
export default Vue.extend({
  components: {
    RecommendChemical
  },
  props: {
    reading: {
      type: Object,
      required: true
    },
    pool: {
      type: Object,
      required: true
    }
  },

  methods: {
    chemicalInRange(value, range) {
      return value >= range[0] && value <= range[1]
    },
    chemicalLowOrHigh(value, range) {
      return value <= range[1]
    }
  }
})
</script>
