<template>
  <v-container>
    <!-- NEW MODE -->
    <v-card v-if="!editMode">
      <!-- Title -->
      <v-card-title class="headline">Create New Reading</v-card-title>
      <!-- New Reading Form -->
      <v-form
        ref="newReadingForm"
        v-if="!editMode"
        @submit.prevent="createReading"
        class="mx-4"
      >
        <!-- Calculate LSI Switch -->
        <v-switch
          v-model="calculateLsi"
          label="Calculate LSI"
          @change="resetValidation"
        ></v-switch>
        <v-row>
          <!-- Associated Pool Select -->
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

          <!-- Date Picker-->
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

          <!-- Temperature -->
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
            <!-- Chlorine -->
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

            <!-- Combined Chlorine -->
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

            <!-- PH -->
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

            <!-- PH Reagent -->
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
            <!-- Cyanuric Acid -->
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

            <!-- Alkalinity -->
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

            <!-- Calcium Hardness -->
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

            <!-- Sodium -->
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
            <!-- TDS -->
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
        <v-row>
          <!-- Notes -->
          <v-col cols="12">
            <v-text-field
              v-model="notes"
              type="text"
              label="Notes"
              prepend-icon="mdi-pencil"
            ></v-text-field>
          </v-col>
        </v-row>

        <!-- Card Actions -->
        <v-card-actions>
          <!-- Cancel -->
          <v-btn color="error" to="/">Cancel</v-btn>

          <v-spacer></v-spacer>
          <!-- Submit -->
          <v-btn :disabled="$v.invalid" type="submit" color="primary"
            >Submit</v-btn
          >
        </v-card-actions>
      </v-form>
    </v-card>

    <!--  -->
    <!-- EDIT MODE -->
    <!--  -->
    <v-card v-if="editMode">
      <!-- Title -->
      <v-card-title class="headline">Edit Reading</v-card-title>
      <!-- Edit Reading Form -->
      <v-form
        ref="newReadingForm"
        v-if="editMode"
        @submit.prevent="saveReading"
        class="mx-4"
      >
        <!-- Calculate LSI Switch -->
        <v-switch
          v-model="calculateLsi"
          label="Calculate LSI"
          @change="resetValidation"
        ></v-switch>

        <v-row>
          <!-- Associated Pool Select -->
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

          <!-- Date Picker -->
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

          <!-- Temperature -->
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
            <!-- Chlorine -->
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

            <!-- Combined Chlorine -->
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

            <!-- PH -->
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

            <!-- PH Reagent -->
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
            <!-- Cyanuric Acid -->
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

            <!-- Alkalinity -->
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

            <!-- Calcium Hardness -->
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

            <!-- Sodium -->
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
            <!-- TDS -->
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
        <v-row>
          <!-- Notes -->
          <v-col cols="12">
            <v-text-field
              v-model="notes"
              type="text"
              label="Notes"
              prepend-icon="mdi-pencil"
            ></v-text-field>
          </v-col>
        </v-row>

        <!-- Card Actions -->
        <v-card-actions>
          <!-- Cancel -->
          <v-btn color="error" to="/">Cancel</v-btn>

          <v-spacer></v-spacer>

          <!-- Submit -->
          <v-btn :disabled="$v.invalid" type="submit" color="primary"
            >Submit</v-btn
          >
        </v-card-actions>
      </v-form>
    </v-card>
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { required, requiredIf } from "vuelidate/lib/validators"
import { mapState, mapGetters } from "vuex"
import lsi from "@/mixins/lsi.ts"
import * as moment from "moment"
import * as _ from "lodash"

// @group Views
// Create a new Pool. Upon submit, pool object is saved to the backend
// and assigned to the current user.
// `Vuex Store - pool/lastPoolReading, pool/lsiConstants, pool/pools, pool/poolHistory, pool/getEmptyReadingObject`
export default {
  name: "ReadingCreate",
  mixins: [lsi],
  props: {
    // Set's whether the form is in edit mode or new mode.
    editMode: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      // @vuese
      // Reading object for the forms
      reading: {},
      // @vuese
      // Date picker menu
      menu: false,
      // @vuese
      // Vmodel for storing chemical values
      chemicals: {},
      // @vuese
      // Vmodel for pH Reagent
      phReagent: null,
      // @vuese
      // Vmodel for Notes
      notes: null,
      // @vuese
      // Whether or not to calculate LSI
      calculateLsi: true,
      // @vuese
      // Pool id of the selected pool
      poolId: null,
    }
  },
  created() {
    // Fetch pool history so we can see if there is already a reading on the date selected.
    // Fetch All Pools to be able to select a pool for the reading
    this.$store.dispatch("pool/fetchAllPools")
    this.$store.dispatch("pool/fetchPoolHistory")
    if (this.editMode) {
      // set reading to parameter in vue router
      this.reading = this.$route.params.reading
      // set to the reading values
      this.chemicals = this.reading.values
      // set to the ph reagent if it exists
      this.phReagent = this.reading.values.ph.reagent
      // set to the notes if it exists
      this.notes = this.reading.notes
      // set to the pool ID of the previously set pool, not to the current pool
      this.poolId = this.reading.pool.objectId
      // If LSI value is null, then don't enabled calculateLsi by default
      if (!this.reading.lsi.value) this.calculateLsi = false
    } else {
      // set to blank object
      this.reading = this.createFreshReadingObject()
      // set to current date
      this.reading.date = this.currentDate
      // set to blank object
      this.chemicals = _.cloneDeep(this.getEmptyReadingObject)
      // if CurrentPool is set, set the pool to this
      if (localStorage.getItem("currentPool"))
        this.poolId = JSON.parse(localStorage.getItem("currentPool")).objectId
    }
  },
  computed: {
    // @vuese
    // Returns current date, formated
    currentDate() {
      return moment().format("YYYY-MM-DD")
    },

    // @vuese
    // Returns all chemicals that have been recorded
    recordedChemicals() {
      return _.pickBy(this.chemicals, "recorded")
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    dateErrors() {
      const errors = []
      if (!this.$v.reading.date.$dirty) return errors
      !this.$v.reading.date.isUnique &&
        errors.push("There is already a reading on this date")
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
    // Vuex store
    ...mapState("pool", [
      "lastPoolReading",
      "lsiConstants",
      "pools",
      "poolHistory",
    ]),
    ...mapGetters("pool", ["getEmptyReadingObject"]),
  },
  watch: {
    // For date picker menu
    menu(val) {
      val && setTimeout(() => (this.$refs.picker.activePicker = "YEAR"))
    },
  },
  methods: {
    // @vuese
    // Updates the current pool to the newly selected pool.
    updateCurrentPool() {
      this.$store.dispatch("pool/fetchPoolHistory", this.poolId)
      //this.$store.dispatch("pool/fetchPool", this.poolId)
    },

    // @vuese
    // Reset validation for Vuex
    resetValidation() {
      this.$v.$reset()
    },

    // @vuese
    // Create a new reading if no validation errors.
    // Builds the reading object and then calculates LSI if enabled.
    // Saves the reading object to the backend and then forwards to home screen.
    createReading() {
      // touch all validation to find errors
      this.$v.$touch()

      if (!this.$v.$invalid) {
        // strips all the contants from the chemicals object, and just saves value and recorded
        const chems = {}
        _.forOwn(this.chemicals, function (value, key) {
          chems[key] = {
            value: value.value,
            recorded: value.recorded,
          }
        })
        // set reading values to the stripped down chems object
        this.reading.values = chems

        // set ph reagent
        this.reading.values.ph.reagent = this.phReagent

        // set notes
        this.reading.notes = this.notes

        // find and set the pool object
        this.reading.pool = this.pools.find(
          (pool) => pool.objectId === this.poolId
        )
        // if LSI is to be calculated, perform the calculation.
        // the method lsi(reading, chemicals) is provided by the lsi mixin.
        if (this.calculateLsi) {
          this.reading.lsi = {
            value: Number(this.lsi(this.reading, this.chemicals)),
          }
        } else {
          // otherwise set value to null
          this.reading.lsi = { value: null }
        }

        // Save the reading object to the backend then forward to the home screen
        this.$store
          .dispatch("pool/addPoolReading", this.reading)
          .then(() => this.$router.push({ name: "home" }))
      }
    },

    // @vuese
    // Saves the edited reading if no validation errors.
    // Builds the reading object and then calculates LSI if enabled.
    // Saves the reading object to the backend and then forwards to home screen.
    saveReading() {
      // touch all validation to find errors
      this.$v.$touch()
      if (!this.$v.$invalid) {
        // strips all the contants from the chemicals object, and just saves value and recorded
        const chems = {}
        _.forOwn(this.chemicals, function (value, key) {
          chems[key] = {
            value: value.value,
            recorded: value.recorded,
          }
        })

        // set reading values to the stripped down chems object
        this.reading.values = chems

        // set pH reagent
        this.reading.values.ph.reagent = this.phReagent

        // set notes
        this.reading.notes = this.notes

        // find and set the pool object
        this.reading.pool = this.pools.find(
          (pool) => pool.objectId === this.poolId
        )

        // if LSI is to be calculated, perform the calculation.
        // the method lsi(reading, chemicals) is provided by the lsi mixin.
        if (this.calculateLsi) {
          this.reading.lsi = {
            value: Number(this.lsi(this.reading, this.chemicals)),
          }
        } else {
          // otherwise set value to null
          this.reading.lsi = { value: null }
        }

        // Save the reading object to the backend then forward to the Reading Show of the reading
        this.$store.dispatch("pool/updatePoolReading", this.reading).then(() =>
          this.$router.push({
            name: "reading-show",
            params: { objectId: String(this.reading.objectId) },
          })
        )
      }
    },

    // @vuese
    // Save the date from the date picker
    save(date) {
      this.$refs.menu.save(date)
    },

    // @vuese
    // Creates a blank reading object and sets default values
    createFreshReadingObject() {
      const id = null
      const date = null
      const temperature = null
      const notes = null

      return {
        id: id,
        date: date,
        temperature: temperature,
        values: {},
        notes: notes,
      }
    },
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
        },
      },
      temperature: {
        required: requiredIf(function () {
          return this.calculateLsi
        }),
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
