<template>
  <v-container class="pa-0">
    <v-row>
      <v-col class="pt-0" cols="12" md="9">
        <v-card-text class="headline py-0 text--primary"
          >Recommendation</v-card-text
        >
        <v-divider></v-divider>
        <v-container class="px-5">
          <!-- Show recommendations -->
          <v-card light :color="reading.colorLight">
            <v-card-text
              v-for="(rec, index) in recommendation"
              :key="`recommend-${rec}-${index}`"
              class="title py-2 font-weight-bold text--primary"
              >{{ rec }}</v-card-text
            >
            <!-- Show any notes -->
            <v-card-text
              class="subtitle-2 py-0 text--primary"
              v-for="(note, index) in notes"
              :key="`note-${index}`"
              >{{ note }}</v-card-text
            >
          </v-card>
        </v-container>
      </v-col>

      <!-- Extra Input Depending on Chemical -->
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
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"

// @group Components
// Renders recommendations for the passed in chemical.
// `Vuex Store - None`
export default {
  props: {
    // Reading for a single chemical
    reading: {
      type: Object,
      required: true,
    },
    // Standard pool object
    pool: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      // @vuese
      // optional intro, has different formatting from recommendation
      intro: "",

      // @vuese
      // This is the array where recommendations are sent, then displayed recursively to the user
      recommendation: [],

      // @vuese
      // This is for subnotes underneath the recommendation, text is smaller than for recommendation
      notes: [],

      // @vuese
      // Options for chlorine percent level that the user can select
      // Recommended amounts are recalculated depending on this value in chlorineIncreaseTable
      chlorinePercentAvailable: [10, 12, 35, 45, 60, 65, 75, 90, 100],

      // @vuese
      // Model for the selected percentage, defaults to 12
      chlorineSelectedPercent: 12,

      // @vuese
      // Table for increasing chlorine depending on the % of available chlorine
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      chlorineIncreaseTable: {
        10: { amountPer500: 0.64, unit: "fl oz" },
        12: { amountPer500: 0.533, unit: "fl oz" },
        35: { amountPer500: 0.191, unit: "oz" },
        45: { amountPer500: 0.148, unit: "oz" },
        60: { amountPer500: 0.111, unit: "oz" },
        65: { amountPer500: 0.103, unit: "oz" },
        75: { amountPer500: 0.095, unit: "oz" },
        90: { amountPer500: 0.074, unit: "oz" },
        100: { amountPer500: 0.067, unit: "oz" },
      },

      // @vuese
      // Treatment for decreasing chlorine
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      chlorineDecreaseTreatment: { amountPer500: 0.207, unit: "oz" },

      // @vuese
      // Treatment for increasing pH
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      phIncreaseTreatment: { amountPer500: 0.256, unit: "oz" },

      // @vuese
      // Treatment for decreasing pH with Muriatic Acid
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      phDecreaseMuriaticAcid: { amountPer500: 0.458, unit: "fl oz" },

      // @vuese
      // Treatment for decreasing pH with Dry Acid
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      phDecreaseDryAcid: { amountPer500: 0.616, unit: "oz" },

      // @vuese
      // Treatment for increasing Cyanuric Acid
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      cyanuricIncreaseTreatment: { amountPer500: 0.672, unit: "oz" },

      // @vuese
      // Treatment for increasing Alkalinity
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      alkalinityIncreaseTreatment: { amountPer500: 1.12, unit: "oz" },

      // @vuese
      // Treatment for decreasing Alkalinity with Muriatic Acid
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      alkalinityDecreaseMuriaticAcid: { amountPer500: 1.28, unit: "fl oz" },

      // @vuese
      // Treatment for decreasing Alkalinity with Dry Acid
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      alkalinityDecreaseDryAcid: { amountPer500: 1.712, unit: "oz" },

      // @vuese
      // Treatment for increasing Calcium Hardness
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      calciumHardnessIncreaseTreatment: { amountPer500: 0.961, unit: "oz" },

      // @vuese
      // Treatment for increasing Sodium
      // `amountPer500` is the amount required per 500 gallons.
      // `unit` is the unit of measurement
      sodiumIncreaseTreatment: { amountPer500: 100.16, unit: "oz" },
    }
  },

  mounted() {
    // @vuese
    // Set recommendation to the recommendation associated with the passed in chemical
    this.recommendation = this.recommend(this.reading.label)
  },

  computed: {
    // @vuese
    // Divide the pool volume by 500 for calculations
    volumeBy500() {
      return this.pool.gallons / 500
    },
  },

  methods: {
    // @vuese
    // Large method that takes the chemical, and sets recommendations depending on the value.
    // Uses data section to calculate recommendations
    recommend(chemical) {
      const recommendation = []
      const value = this.reading.value
      const low = this.reading.targetRange[0]
      const high = this.reading.targetRange[1]
      let amount = 0

      // Chlorine
      if (chemical === "chlorine") {
        if (value < low) {
          // set the treatment depending on selected available % chlorine
          const treatment = this.chlorineIncreaseTable[
            this.chlorineSelectedPercent
          ]
          let unit = treatment.unit
          const difference = low - value
          amount = this.volumeBy500 * treatment.amountPer500 * difference
          ;[amount, unit] = this.convertUnits(amount, unit)

          recommendation[0] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of " +
            this.chlorineSelectedPercent +
            "% chlorine"
        } else if (value > high) {
          let unit = this.chlorineDecreaseTreatment.unit
          const difference = value - high
          amount =
            this.volumeBy500 *
            this.chlorineDecreaseTreatment.amountPer500 *
            difference
          ;[amount, unit] = this.convertUnits(amount, unit)

          recommendation[0] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of Sodium Thiosulfate 5-Hydrate (100%)"
        }
        // calculate chlorine shock
        const shockTreatment = this.chlorineIncreaseTable[
          this.chlorineSelectedPercent
        ]
        let shockUnit = shockTreatment.unit
        let shockAmount = 0
        const shockDifference = 30 - value

        shockAmount =
          this.volumeBy500 * shockTreatment.amountPer500 * shockDifference
        ;[shockAmount, shockUnit] = this.convertUnits(shockAmount, shockUnit)

        recommendation[1] = ""

        recommendation[2] = "To shock your pool to 30 PPM:"

        recommendation[3] =
          "Add " +
          shockAmount.toFixed(2) +
          " " +
          shockUnit +
          " of " +
          this.chlorineSelectedPercent +
          "% chlorine"

        // PH
      } else if (chemical === "ph") {
        if (value <= low) {
          let unit = this.phIncreaseTreatment.unit
          amount =
            this.volumeBy500 *
            this.phIncreaseTreatment.amountPer500 *
            this.reading.reagent

          const convert = this.convertUnits(amount, unit)
          amount = convert[0]
          unit = convert[1]

          recommendation[0] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of Soda Ash (Sodium Carbonate, 100%)"
        } else {
          let unit1 = this.phDecreaseMuriaticAcid.unit
          let amount1 =
            this.volumeBy500 *
            this.phDecreaseMuriaticAcid.amountPer500 *
            this.reading.reagent
          const convert1 = this.convertUnits(amount1, unit1)
          amount1 = convert1[0]
          unit1 = convert1[1]
          //[amount, unit] = this.convertUnits(amount, unit);
          let unit2 = this.phDecreaseDryAcid.unit
          let amount2 =
            this.volumeBy500 *
            this.phDecreaseDryAcid.amountPer500 *
            this.reading.reagent
          const convert2 = this.convertUnits(amount2, unit2)
          amount2 = convert2[0]
          unit2 = convert2[1]

          recommendation[0] =
            "Add " +
            amount1.toFixed(2) +
            " " +
            unit1 +
            " of Muriatic Acid (20° Baume / 31.45% HCI)"

          recommendation[1] = "OR"
          recommendation[2] =
            "Add " +
            amount2.toFixed(2) +
            " " +
            unit2 +
            " of Dry Acid (Sodium Bisulfate, 93.2%)"
        }

        // Combined Chlorine
      } else if (chemical === "combinedChlorine") {
        this.intro = "You can reduce Combined Chlorine with one of two methods:"
        recommendation[0] =
          "Superchlorination- raising chlorination above 30 ppm will destroy chloramines"
        recommendation[1] =
          "Secondary Sanitation Systems- UV and Ozone can break down chloramines"

        // Cynauric Acid
      } else if (chemical === "cyanuric") {
        if (value <= low) {
          let unit = this.cyanuricIncreaseTreatment.unit
          const difference = (low - value) / 10
          amount =
            this.volumeBy500 *
            this.cyanuricIncreaseTreatment.amountPer500 *
            difference
          ;[amount, unit] = this.convertUnits(amount, unit)

          this.intro = "Cyanuric Acid can be increased "
          recommendation[0] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of Cyanuric Acid. See notes below."
          this.notes[0] = "Tablets- best way to gradually add stabilzer"
          this.notes[1] =
            "Trichlor- high chlorine and stablizer content. Read package details for usage."
          this.notes[2] =
            "Dichlor- medium chlorine and stablizer content. Read package details for usage."
          this.notes[3] =
            "*Note: If you recently drained your pool or superchlorinated, wait at least 1 week before adjusting Cyanuric Acid levels"
        } else {
          recommendation[0] =
            "Stop adding new stabilizer through tablets. Try to dilute over time."
          recommendation[1] =
            "Drain and refill pool if stabilzer is too high to dilute."
        }

        // Alkalinity
      } else if (chemical === "alkalinity") {
        if (value <= low) {
          let unit = this.alkalinityIncreaseTreatment.unit
          const difference = (low - value) / 10
          amount =
            this.volumeBy500 *
            this.alkalinityIncreaseTreatment.amountPer500 *
            difference
          ;[amount, unit] = this.convertUnits(amount, unit)

          recommendation[0] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of Baking Soda (Sodium Bicarbonate, 100%)"
        } else if (value >= high) {
          let unit1 = this.alkalinityDecreaseMuriaticAcid.unit
          let unit2 = this.alkalinityDecreaseDryAcid.unit
          const difference = (value - high) / 10

          let amount1 =
            this.volumeBy500 *
            this.alkalinityDecreaseMuriaticAcid.amountPer500 *
            difference
          ;[amount1, unit1] = this.convertUnits(amount1, unit1)

          let amount2 =
            this.volumeBy500 *
            this.alkalinityDecreaseDryAcid.amountPer500 *
            difference
          ;[amount2, unit2] = this.convertUnits(amount2, unit2)

          recommendation[0] =
            "Add " +
            amount1.toFixed(2) +
            " " +
            unit1 +
            " of Muriatic Acid (20° Baume / 31.45% HCI)"

          recommendation[1] = "OR"
          recommendation[2] =
            "Add " +
            amount2.toFixed(2) +
            " " +
            unit2 +
            " of Dry Acid (Sodium Bisulfate, 93.2%)"
        }

        // Calcium Hardness
      } else if (chemical === "calciumHardness") {
        if (value <= low) {
          let unit = this.calciumHardnessIncreaseTreatment.unit
          const difference = (low - value) / 10
          amount =
            this.volumeBy500 *
            this.calciumHardnessIncreaseTreatment.amountPer500 *
            difference
          ;[amount, unit] = this.convertUnits(amount, unit)

          recommendation[0] =
            "Add " +
            amount.toFixed(2) +
            " " +
            unit +
            " of Calcium Chloride (77%)"
          this.notes[0] =
            "*Note: If you recently drained your pool, wait at least 1 week before adjusting Calcium Hardness levels."
          this.notes[1] =
            "*Note: If your pool is outdoors, test your tap water to see if it is high in Calcium Hardness. If so, it should rise over time without treatment."
        } else {
          recommendation[0] =
            "Try to dilute over time. Drain and refill pool if Calcium Hardness is too high to dilute."
        }

        // Sodium
      } else if (chemical === "sodium") {
        if (value <= low) {
          let unit = this.sodiumIncreaseTreatment.unit
          const difference = (low - value) / 1500
          amount =
            this.volumeBy500 *
            this.sodiumIncreaseTreatment.amountPer500 *
            difference
          ;[amount, unit] = this.convertUnits(amount, unit)

          recommendation[0] =
            "Add " + amount.toFixed(2) + " " + unit + " of Salt"
          this.notes[0] =
            "*Note: If you recently drained your pool, wait at least 1 week before adjusting Sodium levels."
          this.notes[1] =
            "*Note: If your pool is outdoors, higher temperatures will change your sodium levels. Test regularly when water is heating or cooling."
        } else {
          recommendation[0] =
            "Try to dilute over time. Drain and refill pool if Sodium is too high to dilute."
        }

        // TDS
      } else if (chemical === "tds") {
        if (value >= high) {
          recommendation[0] =
            "Try to dilute over time. Drain and refill pool if TDS is too high to dilute."
        }
      }
      return recommendation
    },
    // @vuese
    // Converts the units to larger units if they exceed a certain threshold.
    // Returns an array with the new amount and unit.
    // @arg Amount `(Number)` - amount of treatment.
    // @arg Unit `(String)` - unit of measurement for the treatment.
    convertUnits(amount, unit) {
      if (amount >= 16) {
        if (unit === "fl oz") {
          if (amount / 16 <= 4) {
            amount = amount / 16
            unit = "pt"
          } else if (amount / 16 <= 8) {
            amount = amount / 32
            unit = "qt"
          } else {
            amount = amount / 128
            unit = "gal"
          }
        } else {
          amount = amount / 16
          unit = "lb"
        }
      }

      return [amount, unit]
    },
  },
}
</script>
