<template>
  <!-- Set background to the chemical's color -->
  <!-- <v-card color="grey lighten-4" class="mb-8 mt-3"> -->
  <v-card class="mb-8 mt-3">
    <!-- <v-card light :color="reading.colorSecondary" class="mb-5"> -->
    <v-row>
      <v-col cols="12" sm="9" class="pt-0">
        <!-- Chemical Name -->
        <v-card-title class="headline">{{ reading.name }}</v-card-title>
        <!-- Chemical Abbreviation -->
        <v-card-text class="py-0 black--text text--primary">
          {{ reading.abb }}
        </v-card-text>
        <!-- Show Chemical's value and the recommended range -->
        <v-card-text class="subtitle-1 pt-0 text--primary">
          <b>{{ reading.value }}</b>
          (Min: {{ reading.targetRange[0] }} Max: {{ reading.targetRange[1] }})
        </v-card-text>
      </v-col>

      <v-col cols="12" sm="3" class="pt-0 mt-0">
        <!-- If chemical is in range, sets background to green. Otherwise sets to red. -->
        <v-card
          tile
          flat
          :color="
            chemicalInRange(reading.value, reading.targetRange)
              ? 'green lighten-2'
              : 'red lighten-1'
          "
        >
          <!-- Set label to Good if it's in range -->
          <v-card-title
            class="title justify-center"
            v-if="chemicalInRange(reading.value, reading.targetRange)"
            >GOOD</v-card-title
          >
          <!-- Set to either Low or High if not in range -->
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
    <!--  Don't show the recommendation if it's within range, except for Chlorine  -->
    <v-container
      class="pa-0"
      v-if="
        !chemicalInRange(reading.value, reading.targetRange) ||
        reading.label === 'chlorine'
      "
    >
      <!-- Show recommendation for correcting chemical levels -->
      <RecommendChemical :reading="reading" :pool="pool" />
    </v-container>
  </v-card>
</template>

<script lang="ts">
import Vue from "vue"
import RecommendChemical from "@/components/RecommendChemical.vue"

// @group Components
// Card that renders a RecommendChemical for the Reading.
// `Vuex Store - none`
export default {
  components: {
    RecommendChemical,
  },
  props: {
    // Reading Object for a single chemical. Passed to RecommendChemical
    reading: {
      type: Object,
      required: true,
    },
    // Standard Pool object. Passed to RecommendChemical
    pool: {
      type: Object,
      required: true,
    },
  },

  methods: {
    //@vuese
    // Used to determine whether or not the chemical value is within the recommended range
    // @arg Value (`String`) - the chemical's value
    // @arg Range (`Array`) - the recommended range of the chemical. [0] is low, [1] is high
    chemicalInRange(value, range) {
      return value >= range[0] && value <= range[1]
    },
    //@vuese
    // Used to determine whether or not the chemical value is low or high.
    // @arg Value- the chemical's value
    // @arg Range- the recommended range of the chemical. [0] is low, [1] is high
    chemicalLowOrHigh(value, range) {
      return value <= range[1]
    },
  },
}
</script>
