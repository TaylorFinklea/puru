<template>
  <v-container class="pa-0">
    <v-row>
      <v-col class="py-0">
        <v-card-text class="title py-0">Recommendation</v-card-text>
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
          @input="recommend(reading.label)"
        ></v-select>

        <!-- PH -->
        <v-text-field
          type="number"
          step="1"
          v-model.number="phReagent"
          label="Drops of Reagent"
          prepend-icon="mdi-water"
          v-if="reading.abb === 'pH'"
          @input="recommend(reading.label)"
          class="py-0"
        ></v-text-field>
      </v-col>
    </v-row>
    <v-row>
      <v-col class="pt-0">
        <v-card-text class="subtitle-1 py-0" v-if="showRecommendation">{{
          recommendation[0]
        }}</v-card-text>
        <v-card-text class="subtitle-1 py-0" v-if="showRecommendation">{{
          recommendation[1]
        }}</v-card-text>
      </v-col>
    </v-row>
  </v-container>
</template>

<script lang="ts">
import Vue from "vue";
import Parse from "parse";
export default Vue.extend({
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
  data() {
    return {
      recommendation: ["", ""],
      showRecommendation: false,
      chlorinePercentAvailable: [10, 12, 35, 45, 60, 65, 75, 90, 100],
      chlorineSelectedPercent: 0,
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
      phReagent: 0,
      phIncreaseTreatment: { amountPer500: 0.256, unit: "oz" },
      phDecreaseTreatment: { amountPer500: 0.458, unit: "fl oz" }
    };
  },

  computed: {
    chlorineRecommend() {
      const recommend = {
        percentAvailableChlorine: 12
      };

      return recommend;
    }
  },

  methods: {
    recommend(chemical) {
      const volumeBy500 = this.pool.gallons / 500;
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
          amount = volumeBy500 * treatment.amountPer500 * difference;
          [amount, unit] = this.convertUnits(amount, unit);

          this.recommendation[0] =
            "To raise your levels from " + value + " ppm to " + low + " ppm";
          this.recommendation[1] =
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
            volumeBy500 *
            this.phIncreaseTreatment.amountPer500 *
            this.phReagent;

          const convert = this.convertUnits(amount, unit);
          amount = convert[0];
          unit = convert[1];

          this.recommendation[0] =
            "To raise your levels from " + value + " to " + low;
          this.recommendation[1] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of Soda Ash (Sodium Carbonate, 100%)";
        } else {
          let unit = this.phDecreaseTreatment.unit;
          const difference = value - high;
          amount =
            volumeBy500 *
            this.phDecreaseTreatment.amountPer500 *
            this.phReagent;
          const convert = this.convertUnits(amount, unit);
          amount = convert[0];
          unit = convert[1];
          //[amount, unit] = this.convertUnits(amount, unit);

          this.recommendation[0] =
            "To lower your levels from " + value + " to " + low;
          this.recommendation[1] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of Muriatic Acid (20° Baume / 31.45% HCI)";
        }
      }

      this.showRecommendation = true;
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
