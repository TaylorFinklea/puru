<template>
  <v-container class="pa-0">
    <v-row>
      <v-col class="pt-0" cols="12" md="9">
        <v-card-text class="headline py-0">Recommendation</v-card-text>
        <v-divider></v-divider>
        <v-container class="px-5">
          <v-card :color="reading.colorLight">
            <v-card-text
              v-for="(rec, index) in recommendation"
              :key="`recommend-${index}`"
              class="title py-2 font-weight-bold text--primary"
              >{{ rec }}</v-card-text
            >
            <v-card-text
              class="subtitle-2 py-0"
              v-for="(note, index) in notes"
              :key="`note-${index}`"
              >{{ note }}</v-card-text
            >
          </v-card>
        </v-container>
      </v-col>
      <v-col class="py-0">
        <!-- CHLORINE -->
        <v-select
          :items="chlorinePercentAvailable"
          v-if="reading.abb === 'FAC'"
          width="100"
          label="Available Chlorine %"
          prepend-icon="mdi-cup-water"
          v-model="chlorineSelectedPercent"
          @input="recommendation = recommend(reading.label)"
        ></v-select>

        <!-- PH -->
        <v-text-field
          type="number"
          step="1"
          v-model.number="reading.reagent"
          label="Drops of Reagent"
          prepend-icon="mdi-water"
          v-if="reading.abb === 'pH'"
          @input="recommendation = recommend(reading.label)"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col class="pt-0"></v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import Vue from "vue";
import { mapState } from "vuex";
import Parse from "parse";
export default Vue.extend({
  props: {
    reading: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      intro: "",
      recommendation: [],
      notes: [],
      chlorinePercentAvailable: [10, 12, 35, 45, 60, 65, 75, 90, 100],
      chlorineSelectedPercent: 12,
      chlorineIncreaseTable: {
        10: { amountPer500: 0.64, unit: "fl oz" },
        12: { amountPer500: 0.533, unit: "fl oz" },
        35: { amountPer500: 0.191, unit: "oz" },
        45: { amountPer500: 0.148, unit: "oz" },
        60: { amountPer500: 0.111, unit: "oz" },
        65: { amountPer500: 0.103, unit: "oz" },
        75: { amountPer500: 0.095, unit: "oz" },
        90: { amountPer500: 0.074, unit: "oz" },
        100: { amountPer500: 0.067, unit: "oz" }
      },
      phIncreaseTreatment: { amountPer500: 0.256, unit: "oz" },
      phDecreaseTreatment: { amountPer500: 0.458, unit: "fl oz" }
    };
  },

  mounted() {
    this.recommendation = this.recommend(this.reading.label);
  },

  computed: {
    volumeBy500() {
      return this.currentPool.gallons / 500;
    },
    ...mapState(["currentPool"])
  },

  methods: {
    recommend(chemical) {
      const recommendation = [];
      const value = this.reading.value;
      const low = this.reading.targetRange[0];
      const high = this.reading.targetRange[1];
      let amount = 0;

      // Chlorine
      if (chemical === "chlorine") {
        const treatment = this.chlorineIncreaseTable[
          this.chlorineSelectedPercent
        ];
        let unit = treatment.unit;
        if (value <= low) {
          const difference = low - value;
          amount = this.volumeBy500 * treatment.amountPer500 * difference;
          [amount, unit] = this.convertUnits(amount, unit);

          //recommendation[0] =
          //  "To raise your levels from " + value + " ppm to " + low + " ppm:";
          recommendation[0] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of " +
            this.chlorineSelectedPercent +
            "% chlorine";
        } else {
          return true;
        }
        // PH
      } else if (chemical === "ph") {
        if (value <= low) {
          let unit = this.phIncreaseTreatment.unit;
          amount =
            this.volumeBy500 *
            this.phIncreaseTreatment.amountPer500 *
            this.reading.reagent;

          const convert = this.convertUnits(amount, unit);
          amount = convert[0];
          unit = convert[1];

          //recommendation[0] = "To correct your pH levels:";
          recommendation[0] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of Soda Ash (Sodium Carbonate, 100%)";
        } else {
          let unit = this.phDecreaseTreatment.unit;
          const difference = value - high;
          amount =
            this.volumeBy500 *
            this.phDecreaseTreatment.amountPer500 *
            this.reading.reagent;
          const convert = this.convertUnits(amount, unit);
          amount = convert[0];
          unit = convert[1];
          //[amount, unit] = this.convertUnits(amount, unit);

          //recommendation[0] = "To correct your pH levels";
          recommendation[0] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of Muriatic Acid (20° Baume / 31.45% HCI)";
        }
      } else if (chemical === "combinedChlorine") {
        this.intro =
          "You can reduce Combined Chlorine with one of two methods:";
        recommendation[0] =
          "Superchlorination- raising chlorination above 30 ppm will destroy chloramines";
        recommendation[1] =
          "Secondary Sanitation Systems- UV and Ozone can break down chloramines";
      } else if (chemical === "cyanuric") {
        this.intro = "Cyanuric Acid can be increased ";
        this.notes[0] =
          "*Note: If you recently drained your pool or superchlorinated, wait at least 1 week before adjusting Cyanuric Acid levels";
      }
      return recommendation;
    },
    convertUnits(amount, unit) {
      if (amount >= 16) {
        if (unit === "fl oz") {
          if (amount / 16 <= 4) {
            amount = amount / 16;
            unit = "pt";
          } else if (amount / 16 <= 8) {
            amount = amount / 32;
            unit = "qt";
          } else {
            amount = amount / 128;
            unit = "gal";
          }
        } else {
          amount = amount / 16;
          unit = "lb";
        }
      }

      return [amount, unit];
    }
  }
});
</script>
