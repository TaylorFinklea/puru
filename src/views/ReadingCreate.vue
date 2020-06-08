<template>
  <v-container>
    <!-- NEW MODE -->
    <v-card v-if="!editMode">
      <v-card-title class="headline">Create New Reading</v-card-title>
      <v-form
        ref="newReadingForm"
        v-if="!editMode"
        @submit.prevent="createReading"
      >
        <v-row>
          <v-col cols="12" lg="4" sm="5">
            <v-select
              class="mx-4"
              label="Selected Pool"
              placeholder="Select a Pool"
              required
              :items="pools"
              v-model="poolId"
              item-text="name"
              item-value="objectId"
              autocomplete
              @change="updateCurrentPool"
            ></v-select>
            <v-switch
              v-model="calculateLsi"
              class="mx-4"
              label="Calculate LSI"
              @change="resetValidation"
            ></v-switch>
            <v-menu
              ref="menu"
              v-model="menu"
              :close-on-content-click="false"
              transition="scale-transition"
              offset-y
              min-width="290px"
            >
              <template v-slot:activator="{ on }">
                <v-text-field
                  class="mx-4"
                  v-model="reading.date"
                  label="Reading Date"
                  prepend-icon="mdi-calendar"
                  readonly
                  v-on="on"
                  :error-messages="dateErrors"
                  @blur="$v.reading.date.$touch()"
                  @input="$v.reading.date.$touch()"
                ></v-text-field>
              </template>
              <v-date-picker
                class="mx-4"
                ref="picker"
                v-model="reading.date"
                :max="new Date().toISOString().substr(0, 10)"
                min="2000-01-01"
                @change="save"
              ></v-date-picker>
            </v-menu>
            <v-text-field
              class="mx-4"
              type="number"
              step=".1"
              v-model.number="reading.temperature"
              label="Temperature °F"
              :error-messages="temperatureErrors"
              prepend-icon="mdi-thermometer"
              placeholder="Pool Temperature"
              @blur="$v.reading.temperature.$touch()"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.chlorine.value"
              type="number"
              :step="chemicals.chlorine.step"
              :label="chemicals.chlorine.abb"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.chlorine.name"
              :color="chemicals.chlorine.colorPrimary"
              @change="chemicals.chlorine.recorded = true"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.combinedChlorine.value"
              type="number"
              :step="chemicals.combinedChlorine.step"
              :label="chemicals.combinedChlorine.abb"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.combinedChlorine.name"
              :color="chemicals.combinedChlorine.colorPrimary"
              @change="chemicals.combinedChlorine.recorded = true"
            ></v-text-field>
            <v-row>
              <v-col>
                <v-text-field
                  class="mx-4"
                  v-model.number="chemicals.ph.value"
                  type="number"
                  :step="chemicals.ph.step"
                  :label="chemicals.ph.abb"
                  :error-messages="phErrors"
                  prepend-icon="mdi-circle-double"
                  :placeholder="chemicals.ph.name"
                  :color="chemicals.ph.colorPrimary"
                  @change="chemicals.ph.recorded = true"
                  @blur="$v.chemicals.ph.$touch()"
                ></v-text-field>
              </v-col>
              <v-col>
                <v-text-field
                  class="mx-4"
                  type="number"
                  step="1"
                  v-model.number="phReagent"
                  label="pH Reagent"
                  prepend-icon="mdi-water"
                  placeholder="Drops"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.cyanuric.value"
              type="number"
              :step="chemicals.cyanuric.step"
              :label="chemicals.cyanuric.abb"
              :error-messages="cyanuricErrors"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.cyanuric.name"
              :color="chemicals.cyanuric.colorPrimary"
              @change="chemicals.cyanuric.recorded = true"
              @blur="$v.chemicals.cyanuric.$touch()"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.alkalinity.value"
              type="number"
              :step="chemicals.alkalinity.step"
              :label="chemicals.alkalinity.abb"
              :error-messages="alkalinityErrors"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.alkalinity.name"
              :color="chemicals.alkalinity.colorPrimary"
              @change="chemicals.alkalinity.recorded = true"
              @blur="$v.chemicals.alkalinity.$touch()"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.calciumHardness.value"
              type="number"
              :step="chemicals.calciumHardness.step"
              :label="chemicals.calciumHardness.abb"
              :error-messages="calciumHardnessErrors"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.calciumHardness.name"
              :color="chemicals.calciumHardness.colorPrimary"
              @change="chemicals.calciumHardness.recorded = true"
              @blur="$v.chemicals.calciumHardness.$touch()"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.sodium.value"
              type="number"
              :step="chemicals.sodium.step"
              :label="chemicals.sodium.abb"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.sodium.name"
              :color="chemicals.sodium.colorPrimary"
              @change="chemicals.sodium.recorded = true"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.tds.value"
              type="number"
              :step="chemicals.tds.step"
              :label="chemicals.tds.abb"
              :error-messages="tdsErrors"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.tds.name"
              :color="chemicals.tds.colorPrimary"
              @change="chemicals.tds.recorded = true"
              @blur="$v.chemicals.tds.$touch()"
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="8" sm="7">
            <ChemicalsTable :chemicals="chemicals" :readonly="false" />
          </v-col>
        </v-row>
        <v-card-actions>
          <v-btn :disabled="$v.invalid" type="submit" color="primary"
            >Submit</v-btn
          >
          <v-spacer></v-spacer>
          <v-btn color="error" to="/">Cancel</v-btn>
        </v-card-actions>
      </v-form>
    </v-card>

    <!-- EDIT MODE -->
    <v-card v-if="editMode">
      <v-card-title class="headline">Edit Reading</v-card-title>
      <v-form
        ref="newReadingForm"
        v-if="editMode"
        @submit.prevent="saveReading"
      >
        <v-row>
          <v-col cols="12" lg="4" sm="5">
            <v-select
              class="mx-4"
              label="Pool"
              placeholder="Select Pool"
              required
              :items="pools"
              v-model="poolId"
              item-text="name"
              item-value="objectId"
              autocomplete
              @change="updateCurrentPool"
            ></v-select>
            <v-switch
              v-model="calculateLsi"
              class="mx-4"
              label="Calculate LSI"
            ></v-switch>
            <v-menu
              ref="menu"
              v-model="menu"
              :close-on-content-click="false"
              transition="scale-transition"
              offset-y
              min-width="290px"
            >
              <template v-slot:activator="{ on }">
                <v-text-field
                  class="mx-4"
                  v-model="reading.date"
                  label="Reading Date"
                  prepend-icon="mdi-calendar"
                  readonly
                  v-on="on"
                  :error-messages="dateErrors"
                  @blur="$v.reading.date.$touch()"
                  @input="$v.reading.date.$touch()"
                ></v-text-field>
              </template>
              <v-date-picker
                class="mx-4"
                ref="picker"
                v-model="reading.date"
                :max="new Date().toISOString().substr(0, 10)"
                min="2000-01-01"
                @change="save"
              ></v-date-picker>
            </v-menu>
            <v-text-field
              class="mx-4"
              type="number"
              step=".1"
              v-model.number="reading.temperature"
              label="Temperature °F"
              prepend-icon="mdi-thermometer"
              placeholder="Pool Temperature"
              @blur="$v.reading.temperature.$touch()"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.chlorine.value"
              type="number"
              :step="chemicals.chlorine.step"
              :label="chemicals.chlorine.abb"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.chlorine.name"
              :color="chemicals.chlorine.colorPrimary"
              @change="chemicals.chlorine.recorded = true"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.combinedChlorine.value"
              type="number"
              :step="chemicals.combinedChlorine.step"
              :label="chemicals.combinedChlorine.abb"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.combinedChlorine.name"
              :color="chemicals.combinedChlorine.colorPrimary"
              @change="chemicals.combinedChlorine.recorded = true"
            ></v-text-field>
            <v-row>
              <v-col>
                <v-text-field
                  class="ml-4"
                  v-model.number="chemicals.ph.value"
                  type="number"
                  :step="chemicals.ph.step"
                  :label="chemicals.ph.abb"
                  :error-messages="phErrors"
                  prepend-icon="mdi-circle-double"
                  :placeholder="chemicals.ph.name"
                  :color="chemicals.ph.colorPrimary"
                  @change="chemicals.ph.recorded = true"
                  @blur="$v.chemicals.ph.$touch()"
                ></v-text-field>
              </v-col>
              <v-col>
                <v-text-field
                  class="mr-4"
                  type="number"
                  step="1"
                  v-model.number="phReagent"
                  label="pH Reagent"
                  prepend-icon="mdi-water"
                  placeholder="Drops"
                ></v-text-field>
              </v-col>
            </v-row>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.cyanuric.value"
              type="number"
              :step="chemicals.cyanuric.step"
              :label="chemicals.cyanuric.abb"
              :error-messages="cyanuricErrors"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.cyanuric.name"
              :color="chemicals.cyanuric.colorPrimary"
              @change="chemicals.cyanuric.recorded = true"
              @blur="$v.chemicals.cyanuric.$touch()"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.alkalinity.value"
              type="number"
              :step="chemicals.alkalinity.step"
              :label="chemicals.alkalinity.abb"
              :error-messages="alkalinityErrors"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.alkalinity.name"
              :color="chemicals.alkalinity.colorPrimary"
              @change="chemicals.alkalinity.recorded = true"
              @blur="$v.chemicals.alkalinity.$touch()"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.calciumHardness.value"
              type="number"
              :step="chemicals.calciumHardness.step"
              :label="chemicals.calciumHardness.abb"
              :error-messages="calciumHardnessErrors"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.calciumHardness.name"
              :color="chemicals.calciumHardness.colorPrimary"
              @change="chemicals.calciumHardness.recorded = true"
              @blur="$v.chemicals.calciumHardness.$touch()"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.sodium.value"
              type="number"
              :step="chemicals.sodium.step"
              :label="chemicals.sodium.abb"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.sodium.name"
              :color="chemicals.sodium.colorPrimary"
              @change="chemicals.sodium.recorded = true"
            ></v-text-field>
            <v-text-field
              class="mx-4"
              v-model.number="chemicals.tds.value"
              type="number"
              :step="chemicals.tds.step"
              :label="chemicals.tds.abb"
              :error-messages="tdsErrors"
              prepend-icon="mdi-circle-double"
              :placeholder="chemicals.tds.name"
              :color="chemicals.tds.colorPrimary"
              @change="chemicals.tds.recorded = true"
              @blur="$v.chemicals.tds.$touch()"
            ></v-text-field>
          </v-col>
          <v-col cols="12" lg="8" sm="7">
            <ChemicalsTable :chemicals="chemicals" :readonly="false" />
          </v-col>
        </v-row>
        <v-card-actions>
          <v-btn :disabled="$v.$invalid" type="submit" color="primary"
            >Submit</v-btn
          >
          <v-spacer></v-spacer>
          <v-btn
            color="error"
            :to="{
              name: 'reading-show',
              params: { objectId: reading.objectId }
            }"
            >Cancel</v-btn
          >
        </v-card-actions>
      </v-form>
    </v-card>
  </v-container>
</template>

<script>
// suppressing ts errors for now until vue 3
//@ts-nocheck
// @ is an alias to /src
import { required, requiredIf } from "vuelidate/lib/validators"
import { mapState, mapGetters } from "vuex"
import ChemicalsTable from "@/components/ChemicalsTable.vue"
import * as moment from "moment"
import * as _ from "lodash"

export default {
  name: "ReadingCreate",
  props: {
    editMode: {
      type: Boolean,
      default: false
    }
  },
  components: {
    ChemicalsTable
  },
  data() {
    return {
      reading: {},
      menu: false,
      chemicals: {},
      phReagent: null,
      calculateLsi: true,
      poolId: null
    }
  },
  validations: {
    reading: {
      date: {
        required,
        isUnique(value) {
          if (this.editMode) {
            const result = this.$store.getters["pool/getExistingReading"](value)
            if (result) {
              if (result.objectId === this.reading.objectId) {
                return true
              } else {
                return false
              }
            }
          }
          return this.$store.getters["pool/getExistingReading"](value)
            ? false
            : true
        }
      },
      temperature: {
        required: requiredIf(function() {
          return this.calculateLsi
        })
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
  },
  created() {
    //this.$store.dispatch("pool/fetchLastPoolReading")
    // Fetch pool history so we can see if there is already a reading on the date selected
    this.$store.dispatch("pool/fetchAllPools")
    this.$store.dispatch("pool/fetchPoolHistory")
    if (this.editMode) {
      this.reading = this.$route.params.reading
      this.chemicals = this.reading.values
      this.phReagent = this.reading.values.ph.reagent
      this.poolId = this.reading.pool.objectId
      if (!this.reading.lsi) this.calculateLsi = false
    } else {
      this.reading = this.createFreshReadingObject()
      this.reading.date = this.currentDate
      this.chemicals = _.cloneDeep(this.getEmptyReadingObject)
      if (localStorage.getItem("currentPool"))
        this.poolId = JSON.parse(localStorage.getItem("currentPool")).objectId
    }
  },
  computed: {
    currentDate() {
      return moment().format("YYYY-MM-DD")
    },
    recordedChemicals() {
      return _.pickBy(this.chemicals, "recorded")
    },
    dateErrors() {
      const errors = []
      if (!this.$v.reading.date.$dirty) return errors
      !this.$v.reading.date.isUnique &&
        errors.push("There is already a reading on this date")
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
    ...mapState("pool", [
      "lastPoolReading",
      "lsiConstants",
      "pools",
      "poolHistory"
    ]),
    ...mapGetters("pool", ["getEmptyReadingObject"])
  },
  watch: {
    menu(val) {
      val && setTimeout(() => (this.$refs.picker.activePicker = "YEAR"))
    }
  },
  methods: {
    updateCurrentPool() {
      this.$store.dispatch("pool/fetchPoolHistory", this.poolId)
      //this.$store.dispatch("pool/fetchPool", this.poolId)
    },
    resetValidation() {
      this.$v.$reset()
    },
    createReading() {
      //this.reading.values = _.cloneDeep(this.recordedChemicals);
      this.$v.$touch()
      if (!this.$v.$invalid) {
        const chems = {}
        _.forOwn(this.chemicals, function(value, key) {
          chems[key] = {
            value: value.value,
            recorded: value.recorded
          }
        })
        this.reading.values = chems
        this.reading.values.ph.reagent = this.phReagent
        this.reading.pool = this.pools.find(
          pool => pool.objectId === this.poolId
        )
        if (this.calculateLsi) {
          this.reading.lsi = { value: Number(this.lsi()) }
        } else {
          this.reading.lsi = { value: null }
        }

        this.$store
          .dispatch("pool/addPoolReading", this.reading)
          .then(() => this.$router.push({ name: "home" }))
      }
    },
    saveReading() {
      this.$v.$touch()
      if (!this.$v.$invalid) {
        const chems = {}
        _.forOwn(this.chemicals, function(value, key) {
          chems[key] = {
            value: value.value,
            recorded: value.recorded
          }
        })
        this.reading.values = chems
        this.reading.values.ph.reagent = this.phReagent
        this.reading.pool = this.pools.find(
          pool => pool.objectId === this.poolId
        )
        if (this.calculateLsi) {
          this.reading.lsi = { value: Number(this.lsi()) }
        } else {
          this.reading.lsi = { value: null }
        }

        this.$store.dispatch("pool/updatePoolReading", this.reading).then(() =>
          this.$router.push({
            name: "reading-show",
            params: { objectId: String(this.reading.objectId) }
          })
        )
      }
    },
    save(date) {
      this.$refs.menu.save(date)
    },
    createFreshReadingObject() {
      const id = null
      const date = null
      const temperature = null

      return {
        id: id,
        date: date,
        temperature: temperature,
        values: {}
      }
    },

    lsi() {
      // need to add logic to only calculate if all of these values are present
      // otherwise it should return false
      let tempIndex = null
      let calIndex = null
      let alkIndex = null
      //let cyaIndex = null;
      let tdsIndex = null

      const temp = this.reading.temperature
      const ph = this.chemicals.ph.value
      const alkalinity = this.chemicals.alkalinity.value
      const cyanuric = this.chemicals.cyanuric.value
      const calcium = this.chemicals.calciumHardness.value
      const tds = this.chemicals.tds.value

      // calculate temperature index
      tempIndex =
        -0.0000005 * (temp * temp * temp) +
        0.00006 * (temp * temp) +
        0.0117 * temp -
        0.4116

      //     for (const factor of this.lsiConstants.factorTemperature) {
      //       if (factor.temp - this.reading.temperature >= 0) {
      //         tempIndex = factor.index;
      //         break;
      //       } else {
      //         tempIndex = 1.0;
      //       }
      //     }

      // calculate calciumHardness index
      calIndex = calcium == 0 ? 0 : 0.4341 * Math.log(calcium) - 0.3926
      //for (const factor of this.lsiConstants.factorCalcium) {
      //  if (factor.ppm - this.reading.values.calciumHardness.value >= 0) {
      //    calIndex = factor.index;
      //    break;
      //  } else {
      //    calIndex = 3.0;
      //  }
      //}

      // calculate alkalinity index
      alkIndex = this.getalkalinityLsiVal(ph, cyanuric, alkalinity)
      //for (const factor of this.lsiConstants.factorAlkalinity) {
      //  if (factor.ppm - this.reading.values.alkalinity.value >= 0) {
      //    alkIndex = factor.index;
      //    break;
      //  } else {
      //    alkIndex = 3.0;
      //  }
      //}

      // calculate cyanuric index
      //for (const factor of this.lsiConstants.factorCyanuric) {
      //  // instead of this, look at the pool and determine if it needs CYA or not (outdoor vs indoor)
      //  if (!this.reading.values.cyanuric.value) {
      //    cyaIndex = 0;
      //  } else {
      //    if (factor.ph - this.reading.values.ph.value >= 0) {
      //      cyaIndex = factor.index;
      //      break;
      //    } else {
      //      cyaIndex = 0.4;
      //    }
      //  }
      //}

      // calculate tds index
      tdsIndex = this.getSaltLsiVal(tds)
      //for (const factor of this.lsiConstants.factorTDS) {
      //  if (this.reading.values.tds.value < 1000) {
      //    tdsIndex = 12.1;
      //  } else {
      //    if (factor.ppm - this.reading.values.tds.value >= 0) {
      //      tdsIndex = factor.index;
      //      break;
      //    } else {
      //      tdsIndex = 12.5;
      //    }
      //  }
      //}
      // const lsi =
      //   (this.reading.values.ph.value +
      //   tempIndex +
      //   calIndex +
      //   (alkIndex - cyaIndex)) -
      //   tdsIndex;

      const lsi = tempIndex + ph + alkIndex + calIndex - tdsIndex

      return lsi.toFixed(2)
    },
    getalkalinityLsiVal(pHVal, cyanuric, alkalinity) {
      let resalkalinity
      let randomNum
      if (pHVal == 6.5) randomNum = 0.11
      else if (pHVal == 6.6) randomNum = 0.132
      else if (pHVal == 6.7) randomNum = 0.154
      else if (pHVal == 6.8) randomNum = 0.176
      else if (pHVal == 6.9) randomNum = 0.198
      else if (pHVal == 7.0) randomNum = 0.22
      else if (pHVal == 7.1) randomNum = 0.24
      else if (pHVal == 7.2) randomNum = 0.26
      else if (pHVal == 7.3) randomNum = 0.28
      else if (pHVal == 7.4) randomNum = 0.3
      else if (pHVal == 7.5) randomNum = 0.315
      else if (pHVal == 7.6) randomNum = 0.33
      else if (pHVal == 7.7) randomNum = 0.34
      else if (pHVal == 7.8) randomNum = 0.35
      else if (pHVal == 7.9) randomNum = 0.535
      else if (pHVal == 8.0) randomNum = 0.36
      else if (pHVal == 8.1) randomNum = 0.36333
      else if (pHVal == 8.2) randomNum = 0.366667
      else if (pHVal == 8.3) randomNum = 0.37
      else if (pHVal == 8.4) randomNum = 0.373333
      else if (pHVal == 8.5) randomNum = 0.38

      cyanuric = cyanuric * randomNum

      const diff = alkalinity - cyanuric
      let logb
      if (diff <= 0) {
        resalkalinity = 0
      } else {
        logb = Math.log(diff)
        resalkalinity = 0.4341 * logb - 0.0074
      }

      return resalkalinity
    },
    getSaltLsiVal(salt) {
      if (salt <= 1000) return 12.1
      else if (salt > 1000 && salt < 1100) return 12.19
      else if (salt >= 1100 && salt < 1200) return 12.199
      else if (salt >= 1200 && salt < 1300) return 12.208
      else if (salt >= 1300 && salt < 1400) return 12.217
      else if (salt >= 1400 && salt < 1500) return 12.226
      else if (salt >= 1500 && salt < 1600) return 12.235
      else if (salt >= 1600 && salt < 1700) return 12.244
      else if (salt >= 1700 && salt < 1800) return 12.253
      else if (salt >= 1800 && salt < 1900) return 12.262
      else if (salt >= 1900 && salt < 2000) return 12.271
      else if (salt >= 2000 && salt < 2100) return 12.29
      else if (salt >= 2100 && salt < 2200) return 12.3
      else if (salt >= 2200 && salt < 2300) return 12.3
      else if (salt >= 2300 && salt < 2400) return 12.31
      else if (salt >= 2400 && salt < 2500) return 12.31
      else if (salt >= 2500 && salt < 2600) return 12.32
      else if (salt >= 2600 && salt < 2700) return 12.33
      else if (salt >= 2700 && salt < 2800) return 12.33
      else if (salt >= 2800 && salt < 2900) return 12.34
      else if (salt >= 2900 && salt < 3000) return 12.34
      else if (salt >= 3000 && salt < 3100) return 12.35
      else if (salt >= 3100 && salt < 3200) return 12.36
      else if (salt >= 3200 && salt < 3300) return 12.36
      else if (salt >= 3300 && salt < 3400) return 12.37
      else if (salt >= 3400 && salt < 3500) return 12.37
      else if (salt >= 3500 && salt < 3600) return 12.38
      else if (salt >= 3600 && salt < 3700) return 12.39
      else if (salt >= 3700 && salt < 3800) return 12.39
      else if (salt >= 3800 && salt < 3900) return 12.4
      else if (salt >= 3900 && salt < 4500) return 12.4
      else if (salt >= 4500) return 12.41
    }
  }
}
</script>
