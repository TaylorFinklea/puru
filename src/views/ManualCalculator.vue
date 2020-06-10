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
        <LsiReport
          v-if="calculateLsi && lsiValue"
          :value="lsiValue"
          class="px-16"
        />
        <v-container v-if="reading.pool.gallons">
          <ChemicalReportCard
            v-for="read in recordedChemicals"
            :key="
              `${read.name}_${reading.pool.gallons}gal_${reading.pool.temperature}_temp`
            "
            :reading="read"
            :pool="reading.pool"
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

export default Vue.extend({
  name: "ManualCalculator",
  mixins: [lsi],
  data() {
    return {
      calculateLsi: true,
      chemicals: {},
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
            value: null,
            recorded: false
          },
          combinedChlorine: {
            value: null,
            recorded: false
          },
          ph: {
            value: null,
            recorded: false
          },
          cyanuric: {
            value: null,
            recorded: false
          },
          alkalinity: {
            value: null,
            recorded: false
          },
          calciumHardness: {
            value: null,
            recorded: false
          },
          sodium: {
            value: null,
            recorded: false
          },
          tds: {
            value: null,
            recorded: false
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
    this.chemicals = _.merge(this.reading.values, this.chemicalConstants)
  },
  methods: {
    resetValidation() {
      this.$v.$reset()
      this.$v.$touch()
    }
  },
  computed: {
    recordedChemicals() {
      return _.pickBy(this.chemicals, "recorded")
    },
    formattedDate() {
      return moment({}).format("dddd, MMMM Do YYYY")
    },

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
      if (!this.$v.chemicals.ph.$dirty) return []
      if (!this.$v.chemicals.ph.$invalid) return errors
      !this.$v.chemicals.ph.required && errors.push("Required to calculate LSI")
      return errors
    },
    cyanuricErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.chemicals.cyanuric.$dirty) return []
      if (!this.$v.chemicals.cyanuric.$invalid) return errors
      !this.$v.chemicals.cyanuric.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    alkalinityErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.chemicals.alkalinity.$dirty) return []
      if (!this.$v.chemicals.alkalinity.$invalid) return errors
      !this.$v.chemicals.alkalinity.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    calciumHardnessErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.chemicals.calciumHardness.$dirty) return []
      if (!this.$v.chemicals.calciumHardness.$invalid) return errors
      !this.$v.chemicals.calciumHardness.required &&
        errors.push("Required to calculate LSI")
      return errors
    },
    tdsErrors() {
      const errors = []
      if (!this.calculateLsi) return []
      if (!this.$v.chemicals.tds.$dirty) return []
      if (!this.$v.chemicals.tds.$invalid) return errors
      !this.$v.chemicals.tds.required &&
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
      }
    },
    chemicals: {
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
})
</script>
