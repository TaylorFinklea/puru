<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Manual Calculator</v-card-title>
      <v-switch
        v-model="calculateLsi"
        class="mx-4"
        label="Calculate LSI"
        @change="resetValidation"
      ></v-switch>
      <v-card-title class="title">Chemicals</v-card-title>
      <v-row>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.values.chlorine.value"
            type="number"
            :step="reading.values.chlorine.step"
            :label="reading.values.chlorine.abb"
            :placeholder="reading.values.chlorine.name"
            :color="reading.values.chlorine.colorPrimary"
            @change="reading.values.chlorine.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.values.combinedChlorine.value"
            type="number"
            :step="reading.values.combinedChlorine.step"
            :label="reading.values.combinedChlorine.abb"
            :placeholder="reading.values.combinedChlorine.name"
            :color="reading.values.combinedChlorine.colorPrimary"
            @change="reading.values.combinedChlorine.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.values.ph.value"
            type="number"
            :step="reading.values.ph.step"
            :label="reading.values.ph.abb"
            :error-messages="phErrors"
            :placeholder="reading.values.ph.name"
            :color="reading.values.ph.colorPrimary"
            @change="reading.values.ph.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.values.cyanuric.value"
            type="number"
            :step="reading.values.cyanuric.step"
            :label="reading.values.cyanuric.abb"
            :error-messages="cyanuricErrors"
            :placeholder="reading.values.cyanuric.name"
            :color="reading.values.cyanuric.colorPrimary"
            @change="reading.values.cyanuric.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.values.alkalinity.value"
            type="number"
            :step="reading.values.alkalinity.step"
            :label="reading.values.alkalinity.abb"
            :error-messages="alkalinityErrors"
            :placeholder="reading.values.alkalinity.name"
            :color="reading.values.alkalinity.colorPrimary"
            @change="reading.values.alkalinity.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.values.calciumHardness.value"
            type="number"
            :step="reading.values.calciumHardness.step"
            :label="reading.values.calciumHardness.abb"
            :error-messages="calciumHardnessErrors"
            :placeholder="reading.values.calciumHardness.name"
            :color="reading.values.calciumHardness.colorPrimary"
            @change="reading.values.calciumHardness.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.values.sodium.value"
            type="number"
            :step="reading.values.sodium.step"
            :label="reading.values.sodium.abb"
            :placeholder="reading.values.sodium.name"
            :color="reading.values.sodium.colorPrimary"
            @change="reading.values.sodium.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.values.tds.value"
            type="number"
            :step="reading.values.tds.step"
            :label="reading.values.tds.abb"
            :error-messages="tdsErrors"
            :placeholder="reading.values.tds.name"
            :color="reading.values.tds.colorPrimary"
            @change="reading.values.tds.recorded = true"
            @blur="$v.$touch()"
          ></v-text-field>
        </v-col>
      </v-row>
      <v-card-title class="title">Pool</v-card-title>
      <v-row>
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
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-switch
            inset
            label="In Ground"
            v-model="reading.pool.inGround"
          ></v-switch>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-switch
            inset
            label="Outdoors"
            v-model="reading.pool.outdoors"
          ></v-switch>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-switch
            inset
            label="Pool RX"
            v-model="reading.pool.poolRX"
          ></v-switch>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-switch inset label="Spa" v-model="reading.pool.spa"></v-switch>
        </v-col>
      </v-row>
    </v-card>
    <v-card class="mt-10">
      <v-card-title class="headline">Report</v-card-title>
      <v-container class="px-5 pb-5">
        <LsiReport v-if="calculateLsi" :value="lsiValue" class="px-16" />
        <ChemicalReportCard
          v-for="read in reading.values"
          :key="
            `${read.name}_${reading.pool.gallons}gal_${reading.pool.temperature}_temp`
          "
          :reading="read"
          :pool="reading.pool"
        />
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

export default Vue.extend({
  name: "ManualCalculator",
  mixins: [lsi],
  data() {
    return {
      calculateLsi: true,
      reading: {
        temperature: null,
        pool: {
          gallons: null,
          inGround: false,
          outdoors: false,
          poolRX: false,
          spa: false
        },
        values: {
          chlorine: {
            value: null
          },
          combinedChlorine: {
            value: null
          },
          ph: {
            value: null
          },
          cyanuric: {
            value: null
          },
          alkalinity: {
            value: null
          },
          calciumHardness: {
            value: null
          },
          sodium: {
            value: null
          },
          tds: {
            value: null
          }
        }
      }
    }
  },
  components: {
    ChemicalReportCard,
    LsiReport
  },
  created() {
    this.reading.values = _.merge(this.reading.values, this.chemicalConstants)
  },
  methods: {
    resetValidation() {
      this.$v.$reset()
    }
  },
  computed: {
    formattedDate() {
      return moment({}).format("dddd, MMMM Do YYYY")
    },

    lsiValue() {
      return Number(this.lsi(this.reading, this.reading.values))
    },
    dateErrors() {
      const errors = []
      if (!this.$v.reading.date.$dirty) return errors
      !this.$v.reading.date.isUnique &&
        errors.push("There is already a reading on this date")
      return errors
    },
    gallonErrors() {
      const errors = []
      if (!this.$v.reading.pool.gallons.$dirty) return errors
      !this.$v.reading.pool.gallons.required && errors.push("Required")
      return errors
    },
    temperatureErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.reading.temperature.$dirty) return errors
      !this.$v.reading.temperature.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    phErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.reading.values.ph.$dirty) return []
      if (!this.$v.reading.values.ph.$invalid) return errors
      !this.$v.reading.values.ph.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    cyanuricErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.reading.values.cyanuric.$dirty) return []
      if (!this.$v.reading.values.cyanuric.$invalid) return errors
      !this.$v.reading.values.cyanuric.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    alkalinityErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.reading.values.alkalinity.$dirty) return []
      if (!this.$v.reading.values.alkalinity.$invalid) return errors
      !this.$v.reading.values.alkalinity.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    calciumHardnessErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.reading.values.calciumHardness.$dirty) return []
      if (!this.$v.reading.values.calciumHardness.$invalid) return errors
      !this.$v.reading.values.calciumHardness.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    tdsErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.reading.values.tds.$dirty) return []
      if (!this.$v.reading.values.tds.$invalid) return errors
      !this.$v.reading.values.tds.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    ...mapState("pool", ["chemicalConstants", "lsiConstants"])
  },
  validations: {
    reading: {
      temperature: {
        required: requiredIf(function() {
          return this.calculateLsi
        })
      },
      pool: {
        gallons: {
          required
        }
      },
      values: {
        ph: {
          value: {
            required: requiredIf(function() {
              return this.calculateLsi
            })
          }
        },
        cyanuric: {
          value: {
            required: requiredIf(function() {
              return this.calculateLsi
            })
          }
        },
        alkalinity: {
          value: {
            required: requiredIf(function() {
              return this.calculateLsi
            })
          }
        },
        calciumHardness: {
          value: {
            required: requiredIf(function() {
              return this.calculateLsi
            })
          }
        },
        tds: {
          value: {
            required: requiredIf(function() {
              return this.calculateLsi
            })
          }
        }
      }
    }
  }
})
</script>
