<template>
  <v-card class="px-6 py-0" flat>
    <!-- Top level card -->
    <v-card color="grey lighten-3">
      <v-row>
        <!-- Display LSI name from contants -->
        <v-col cols="12" md="9">
          <v-card-title class="headline text--primary">{{
            lsi.name
          }}</v-card-title>
        </v-col>
        <v-col cols="12" md="3" class="pt-0">
          <v-card data-testid="card-lsi" flat :color="gradient" class="">
            <!-- Shows LSI value -->
            <v-card-text
              data-testid="card-lsi-text01"
              label="card-lsi-text01"
              class="d-flex align-center justify-center title text--primary"
              >{{ lsi.value }}</v-card-text
            >
          </v-card>
        </v-col>
      </v-row>
      <!-- Text showing the status of the LSI value -->
      <v-card-text class="title text--primary pt-0"
        >Pool Status: {{ status }}</v-card-text
      >
    </v-card>
  </v-card>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"
import * as _ from "lodash"

// @group Components
// Renders a card to show the LSI value and whether or not it's balanced.
// `Vuex Store - pool/lsiContants`
export default {
  name: "LsiReport",
  props: {
    // The LSI value
    value: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      //@vuese
      // Colors used for the background behind the LSI value.
      gradients: [
        "deep-orange",
        "orange",
        "amber",
        "yellow",
        "lime",
        "light-green",
        "green",
        "teal",
        "cyan",
        "light-blue",
        "blue",
        "indigo",
        "deep-purple",
      ],
    }
  },
  computed: {
    // @vuese
    // Combines the LSI value passed in, with the LSI contants from Vuex store
    // and returns it as an object
    // @type Object
    lsi() {
      return _.merge({ value: this.value }, this.lsiConstants)
    },
    // @vuese
    // Depending on the value, it will return either corrosive, balanced or scale forming
    // @type String
    status() {
      if (this.lsi.value < -0.5) return "Extreamely Corrosive"
      else if (this.lsi.value < -0.4) return "Very Corrosive"
      else if (this.lsi.value < -0.3) return "Corrosive"
      else if (this.lsi.value < -0.1) return "Acceptable but Almost Corrosive"
      else if (this.lsi.value < 0.0) return "Acceptable but Somewhat Corrosive"
      else if (this.lsi.value < 0.3) return "Balanced"
      else if (this.lsi.value < 0.4) return "Scale Forming"
      else if (this.lsi.value < 0.5) return "High Scale Forming"
      else return "Extream Scale Forming"
    },
    // @vuese
    // Returns the color for the LSI background.
    // The first value up to 'green darken-1' is for various corosive levels
    // Green darken-1 is perfectly balanced
    // 'green darken-1' to the last is for various levels of balanced then scale forming.
    // Bascially, deep orange is most corosive, and deep purple is most scale forming.
    // @type String
    gradient() {
      if (this.lsi.value < -0.5) return this.gradients[0]
      else if (this.lsi.value < -0.4) return this.gradients[1]
      else if (this.lsi.value < -0.3) return this.gradients[2]
      else if (this.lsi.value < -0.2) return this.gradients[3]
      else if (this.lsi.value < -0.1) return this.gradients[4]
      else if (this.lsi.value < 0) return this.gradients[5]
      else if (this.lsi.value < 0.3) return this.gradients[6]
      else if (this.lsi.value < 0.35) return this.gradients[7]
      else if (this.lsi.value < 0.4) return this.gradients[8]
      else if (this.lsi.value < 0.45) return this.gradients[9]
      else if (this.lsi.value < 0.5) return this.gradients[10]
      else if (this.lsi.value < 0.55) return this.gradients[11]
      else return this.gradients[12]
    },
    // @vuese
    ...mapState("pool", ["lsiConstants"]),
  },
}
</script>

<style></style>
