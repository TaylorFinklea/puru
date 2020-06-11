<template>
  <v-container>
    <!-- NEW MODE -->
    <v-card v-if="!editMode">
      <v-card-title class="headline">Create New Reading</v-card-title>
      <v-form
        ref="newReadingForm"
        v-if="!editMode"
        @submit.prevent="createReading"
        class="mx-4"
      >
        <v-switch
          v-model="calculateLsi"
          label="Calculate LSI"
          @change="resetValidation"
        ></v-switch>
        <v-row>
          <v-col cols="12" md="4">
            <v-select
              label="Selected Pool"
              placeholder="Select a Pool"
              required
              :items="pools"
              v-model="poolId"
              item-text="name"
              item-value="objectId"
              autocomplete
              prepend-icon="mdi-pool"
              @change="updateCurrentPool"
            ></v-select>
          </v-col>
          <v-col cols="12" md="4">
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
                ref="picker"
                v-model="reading.date"
                :max="new Date().toISOString().substr(0, 10)"
                min="2000-01-01"
                @change="save"
              ></v-date-picker>
            </v-menu>
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              type="number"
              step=".1"
              v-model.number="reading.temperature"
              label="Temperature °F"
              :error-messages="temperatureErrors"
              prepend-icon="mdi-thermometer"
              placeholder="Pool Temperature"
              @blur="$v.reading.temperature.$touch()"
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-row>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            <v-col cols="12" md="3">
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
          <v-row>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" md="3">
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
          </v-row>
        </v-row>
        <v-card-actions>
          <v-btn color="error" to="/">Cancel</v-btn>
          <v-spacer></v-spacer>
          <v-btn :disabled="$v.invalid" type="submit" color="primary"
            >Submit</v-btn
          >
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
        class="mx-4"
      >
        <v-switch
          v-model="calculateLsi"
          label="Calculate LSI"
          @change="resetValidation"
        ></v-switch>
        <v-row>
          <v-col cols="12" md="4">
            <v-select
              label="Selected Pool"
              placeholder="Select a Pool"
              required
              :items="pools"
              v-model="poolId"
              item-text="name"
              item-value="objectId"
              autocomplete
              prepend-icon="mdi-pool"
              @change="updateCurrentPool"
            ></v-select>
          </v-col>
          <v-col cols="12" md="4">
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
                ref="picker"
                v-model="reading.date"
                :max="new Date().toISOString().substr(0, 10)"
                min="2000-01-01"
                @change="save"
              ></v-date-picker>
            </v-menu>
          </v-col>
          <v-col cols="12" md="4">
            <v-text-field
              type="number"
              step=".1"
              v-model.number="reading.temperature"
              label="Temperature °F"
              :error-messages="temperatureErrors"
              prepend-icon="mdi-thermometer"
              placeholder="Pool Temperature"
              @blur="$v.reading.temperature.$touch()"
            ></v-text-field>
          </v-col>
        </v-row>
        <v-row>
          <v-row>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            <v-col cols="12" md="3">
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
          <v-row>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            </v-col>
            <v-col cols="12" md="3">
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
            </v-col>
          </v-row>
          <v-row>
            <v-col cols="12" md="3">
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
          </v-row>
        </v-row>
        <v-card-actions>
          <v-btn color="error" to="/">Cancel</v-btn>
          <v-spacer></v-spacer>
          <v-btn :disabled="$v.invalid" type="submit" color="primary"
            >Submit</v-btn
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
import Vue from "vue"
import { required, requiredIf } from "vuelidate/lib/validators"
import { mapState, mapGetters } from "vuex"
import lsi from "@/mixins/lsi.ts"
import * as moment from "moment"
import * as _ from "lodash"

export default Vue.extend({
  name: "ReadingCreate",
  mixins: [lsi],
  props: {
    editMode: {
      type: Boolean,
      default: false
    }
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
          this.reading.lsi = {
            value: Number(this.lsi(this.reading, this.chemicals))
          }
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
          this.reading.lsi = {
            value: Number(this.lsi(this.reading, this.chemicals))
          }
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
    }
  }
})
</script>
