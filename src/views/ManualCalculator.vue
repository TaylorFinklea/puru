<template>
  <v-container>
    <v-card>
      <!-- Title -->
      <v-card-title class="headline">Manual Calculator</v-card-title>
      <!-- Switch for calculating LSI or not -->
      <v-switch
        v-model="calculateLsi"
        class="mx-4"
        label="Calculate LSI"
        @change="resetValidation"
      ></v-switch>
      <!-- Section for Chemicals -->
      <v-card-title class="title">Chemicals</v-card-title>
      <v-row>
        <!-- Chlorine -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="chemicals.chlorine.value"
            type="number"
            :step="chemicals.chlorine.step"
            :label="chemicals.chlorine.abb"
            :placeholder="chemicals.chlorine.name"
            :color="chemicals.chlorine.colorPrimary"
            @change="chemicals.chlorine.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <!-- Combined Chlorine -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="chemicals.combinedChlorine.value"
            type="number"
            :step="chemicals.combinedChlorine.step"
            :label="chemicals.combinedChlorine.abb"
            :placeholder="chemicals.combinedChlorine.name"
            :color="chemicals.combinedChlorine.colorPrimary"
            @change="chemicals.combinedChlorine.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <!-- pH -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="chemicals.ph.value"
            type="number"
            :step="chemicals.ph.step"
            :label="chemicals.ph.abb"
            :error-messages="phErrors"
            :placeholder="chemicals.ph.name"
            :color="chemicals.ph.colorPrimary"
            @change="chemicals.ph.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <!-- Cyanuric Acid -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="chemicals.cyanuric.value"
            type="number"
            :step="chemicals.cyanuric.step"
            :label="chemicals.cyanuric.abb"
            :error-messages="cyanuricErrors"
            :placeholder="chemicals.cyanuric.name"
            :color="chemicals.cyanuric.colorPrimary"
            @change="chemicals.cyanuric.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <!-- Alkalinity -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="chemicals.alkalinity.value"
            type="number"
            :step="chemicals.alkalinity.step"
            :label="chemicals.alkalinity.abb"
            :error-messages="alkalinityErrors"
            :placeholder="chemicals.alkalinity.name"
            :color="chemicals.alkalinity.colorPrimary"
            @change="chemicals.alkalinity.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <!-- Calcium Hardness -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="chemicals.calciumHardness.value"
            type="number"
            :step="chemicals.calciumHardness.step"
            :label="chemicals.calciumHardness.abb"
            :error-messages="calciumHardnessErrors"
            :placeholder="chemicals.calciumHardness.name"
            :color="chemicals.calciumHardness.colorPrimary"
            @change="chemicals.calciumHardness.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <!-- Sodium -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="chemicals.sodium.value"
            type="number"
            :step="chemicals.sodium.step"
            :label="chemicals.sodium.abb"
            :placeholder="chemicals.sodium.name"
            :color="chemicals.sodium.colorPrimary"
            @change="chemicals.sodium.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <!-- TDS -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="chemicals.tds.value"
            type="number"
            :step="chemicals.tds.step"
            :label="chemicals.tds.abb"
            :error-messages="tdsErrors"
            :placeholder="chemicals.tds.name"
            :color="chemicals.tds.colorPrimary"
            @change="chemicals.tds.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
      </v-row>

      <!-- Section for Pool -->
      <v-card-title class="title">Pool</v-card-title>
      <v-row>
        <!-- Gallons -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.pool.gallons"
            label="Gallons"
            color="cyan"
            required
            :error-messages="gallonErrors"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <!-- Temperature -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.temperature"
            label="Temperature"
            color="red"
            :error-messages="temperatureErrors"
            required
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <!-- In Ground -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-switch
            inset
            label="In Ground"
            v-model="reading.pool.inGround"
          ></v-switch>
        </v-col>
        <!-- Outdoors -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-switch
            inset
            label="Outdoors"
            v-model="reading.pool.outdoors"
          ></v-switch>
        </v-col>
        <!-- Pool RX -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-switch
            inset
            label="Pool RX"
            v-model="reading.pool.poolRX"
          ></v-switch>
        </v-col>
        <!-- Spa -->
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-switch inset label="Spa" v-model="reading.pool.spa"></v-switch>
        </v-col>
      </v-row>
    </v-card>

    <!-- Report Section -->
    <v-card class="mt-10">
      <v-card-title class="headline">Report</v-card-title>
      <v-container class="px-5 pb-5">
        <!-- If LSI is set, show the report -->
        <LsiReport
          v-if="calculateLsi && lsiValue"
          :value="lsiValue"
          class="px-14"
        />
        <!-- If gallons has been filled out, show the report for recorded chemicals -->
        <v-container v-if="reading.pool.gallons">
          <ChemicalReportCard
            v-for="read in recordedChemicals"
            :key="`${read.name}_${reading.pool.gallons}gal_${read.value}`"
            :reading="read"
            :pool="reading.pool"
            class="mx-3"
          />
        </v-container>
      </v-container>
    </v-card>
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"
import ChemicalReportCard from "@/components/ChemicalReportCard.vue"
import { required, requiredIf } from "vuelidate/lib/validators"
import LsiReport from "@/components/LsiReport.vue"
import lsi from "@/mixins/lsi.ts"
import * as _ from "lodash"
import moment from "moment"

// @group Views
// A manual calculator that mirrors the functionality of the Report for a reading.
// This does not create a reading and will not be saved to the backend.
// Shows the same information as the ReadingReport, while being able to enter the reading and pool information manually.
// `Vuex Store - None`
export default {
  name: "ManualCalculator",
  mixins: [lsi],
  data() {
    return {
      // Whether or not to calculate LSI
      calculateLsi: true,
      // Holds all of the chemicals and their values, merged with the chemical constants.
      // Vmodel for the chemical inputs in the form
      chemicals: {},
      // Blank reading object, vmodel for the form, except for Values, which is handled by Chemicals
      reading: {
        temperature: null,
        pool: {
          gallons: null,
          inGround: false,
          outdoors: false,
          poolRX: false,
          spa: false,
        },
        values: {
          chlorine: {
            value: null,
            recorded: false,
          },
          combinedChlorine: {
            value: null,
            recorded: false,
          },
          ph: {
            value: null,
            recorded: false,
          },
          cyanuric: {
            value: null,
            recorded: false,
          },
          alkalinity: {
            value: null,
            recorded: false,
          },
          calciumHardness: {
            value: null,
            recorded: false,
          },
          sodium: {
            value: null,
            recorded: false,
          },
          tds: {
            value: null,
            recorded: false,
          },
        },
      },
    }
  },
  components: {
    ChemicalReportCard,
    LsiReport,
  },
  created() {
    // Merge the reading.values with the chemical contants
    this.chemicals = _.merge(this.reading.values, this.chemicalConstants)
  },
  methods: {
    // @vuese
    // Reset validation for vuelidate, then touch everything.
    resetValidation() {
      this.$v.$reset()
      this.$v.$touch()
    },
  },
  computed: {
    // @vuese
    // Returns only the chemicals that were marked as recorded.
    // @type Object
    recordedChemicals() {
      return _.pickBy(this.chemicals, "recorded")
    },

    // @vuese
    // Returns the date formatted to human readable
    // @type String
    formattedDate() {
      return moment({}).format("dddd, MMMM Do YYYY")
    },

    // @vuese
    // Returns the lsi value, if all required chemicals have been entered.
    // Otherwise returns null
    // @type `Number / Null`
    lsiValue() {
      if (
        this.chemicals.ph.value &&
        this.chemicals.cyanuric.value &&
        this.chemicals.alkalinity.value &&
        this.chemicals.calciumHardness.value &&
        this.chemicals.tds.value &&
        this.reading.temperature
      )
        return Number(this.lsi(this.reading, this.reading.values))
      else return null
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    gallonErrors() {
      const errors = []
      if (!this.$v.reading.pool.gallons.$dirty) return errors
      !this.$v.reading.pool.gallons.required && errors.push("Required")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    temperatureErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.reading.temperature.$dirty) return errors
      !this.$v.reading.temperature.required &&
        errors.push("Required to calculate LSI")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    phErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.chemicals.ph.$dirty) return []
      if (!this.$v.chemicals.ph.$invalid) return errors
      !this.$v.chemicals.ph.required && errors.push("Required to calculate LSI")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    cyanuricErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.chemicals.cyanuric.$dirty) return []
      if (!this.$v.chemicals.cyanuric.$invalid) return errors
      !this.$v.chemicals.cyanuric.required &&
        errors.push("Required to calculate LSI")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    alkalinityErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.chemicals.alkalinity.$dirty) return []
      if (!this.$v.chemicals.alkalinity.$invalid) return errors
      !this.$v.chemicals.alkalinity.required &&
        errors.push("Required to calculate LSI")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    calciumHardnessErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.chemicals.calciumHardness.$dirty) return []
      if (!this.$v.chemicals.calciumHardness.$invalid) return errors
      !this.$v.chemicals.calciumHardness.required &&
        errors.push("Required to calculate LSI")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    tdsErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.chemicals.tds.$dirty) return []
      if (!this.$v.chemicals.tds.$invalid) return errors
      !this.$v.chemicals.tds.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    ...mapState("pool", ["chemicalConstants", "lsiConstants"]),
  },
  validations: {
    reading: {
      temperature: {
        required: requiredIf(function () {
          return this.calculateLsi
        }),
      },
      pool: {
        gallons: {
          required,
        },
      },
    },
    chemicals: {
      ph: {
        value: {
          required: requiredIf(function () {
            return this.calculateLsi
          }),
        },
      },
      cyanuric: {
        value: {
          required: requiredIf(function () {
            return this.calculateLsi
          }),
        },
      },
      alkalinity: {
        value: {
          required: requiredIf(function () {
            return this.calculateLsi
          }),
        },
      },
      calciumHardness: {
        value: {
          required: requiredIf(function () {
            return this.calculateLsi
          }),
        },
      },
      tds: {
        value: {
          required: requiredIf(function () {
            return this.calculateLsi
          }),
        },
      },
    },
  },
}
</script>
