<template>
  <v-container>
    <!-- NEW MODE -->
    <v-card v-if="!editMode">
      <!-- Title -->
      <v-card-title class="headline">Create New Pool</v-card-title>
      <!-- New Pool Form -->
      <v-form ref="newPoolForm" @submit.prevent="createPool">
        <v-row>
          <v-col cols="12" md="4">
            <!-- Name -->
            <v-text-field
              v-model="pool.name"
              required
              label="Name"
              type="text"
              :error-messages="nameErrors"
              placeholder="Pool Name"
              @blur="$v.pool.name.$touch()"
              class="mx-4"
              counter
              maxlength="24"
            ></v-text-field>
            <!-- Gallons -->
            <v-text-field
              v-model.number="pool.gallons"
              :error-messages="gallonsErrors"
              required
              label="Gallons"
              type="number"
              placeholder="Gallons"
              @blur="$v.pool.gallons.$touch()"
              class="mx-4"
              counter
              maxlength="15"
            ></v-text-field>
            <!-- Finishes -->
            <v-select
              :items="finishes"
              label="Finish"
              placeholder="Pool Finish"
              :error-messages="finishErrors"
              @blur="$v.pool.finish.$touch()"
              class="mx-4"
              v-model="pool.finish"
            ></v-select>
            <!-- Pump Features -->
            <v-select
              v-model="pool.pumpFeatures"
              class="mx-4"
              label="Pump Features"
              multiple
              :items="pumpFeatures"
              v-if="pool.pump"
            >
              <!-- This just shows one feature name, then the number of remaining features -->
              <template v-slot:selection="{ item, index }">
                <v-chip v-if="index === 0">
                  <span>{{ item }}</span>
                </v-chip>
                <span v-if="index === 1" class="grey--text caption"
                  >+{{ pool.pumpFeatures.length - 1 }}</span
                >
              </template>
            </v-select>
            <!-- Chlorinator Features -->
            <v-select
              v-model="pool.chlorinatorFeatures"
              class="mx-4"
              label="Chlorinator Features"
              multiple
              :items="chlorinatorFeatures"
              v-if="pool.chlorinator"
            >
              <!-- This just shows one feature name, then the number of remaining features -->
              <template v-slot:selection="{ item, index }">
                <v-chip v-if="index === 0">
                  <span>{{ item }}</span>
                </v-chip>
                <span v-if="index === 1" class="grey--text caption"
                  >+{{ pool.chlorinatorFeatures.length - 1 }}</span
                >
              </template>
            </v-select>
          </v-col>
          <!-- Switches for pool features -->
          <v-col cols="6" md="4">
            <v-switch
              v-model="pool.inGround"
              inset
              class="mx-4"
              label="In Ground"
            ></v-switch>
            <v-switch
              v-model="pool.outdoors"
              inset
              class="mx-4"
              label="Outdoors"
            ></v-switch>
            <v-switch
              v-model="pool.spa"
              inset
              class="mx-4"
              label="Spa"
            ></v-switch>
            <v-switch
              v-model="pool.lights"
              inset
              class="mx-4"
              label="Lights"
            ></v-switch>
            <v-switch
              v-model="pool.heater"
              inset
              class="mx-4"
              label="Heater"
            ></v-switch>
          </v-col>
          <v-col cols="6" md="4">
            <v-switch
              v-model="pool.pump"
              inset
              class="mx-4"
              label="Pump"
            ></v-switch>
            <v-switch
              v-model="pool.chlorinator"
              inset
              class="mx-4"
              label="Chlorinator"
            ></v-switch>
            <v-switch
              v-model="pool.poolRX"
              inset
              class="mx-4"
              label="PoolRX"
            ></v-switch>
            <v-switch
              v-model="pool.acidInjector"
              inset
              class="mx-4"
              label="Acid Injector"
            ></v-switch>
          </v-col>
        </v-row>
        <!-- Form actions -->
        <v-card-actions>
          <v-btn color="error" to="/">Cancel</v-btn>
          <v-spacer></v-spacer>
          <v-btn :disabled="$v.$invalid" type="submit" color="primary"
            >Submit</v-btn
          >
        </v-card-actions>
      </v-form>
    </v-card>

    <!-- EDIT MODE -->
    <v-card v-if="editMode">
      <!-- Title -->
      <v-card-title class="headline">Edit Pool</v-card-title>
      <!-- Form for editing a pool -->
      <v-form ref="newPoolForm" v-if="editMode" @submit.prevent="savePool">
        <v-row>
          <v-col cols="12" md="4">
            <!-- Name -->
            <v-text-field
              v-model="pool.name"
              required
              label="Name"
              type="text"
              placeholder="Pool Name"
              class="mx-4"
            ></v-text-field>
            <!-- Gallons -->
            <v-text-field
              v-model.number="pool.gallons"
              :error-messages="gallonsErrors"
              required
              label="Gallons"
              type="number"
              placeholder="Gallons"
              @blur="$v.pool.gallons.$touch()"
              class="mx-4"
            ></v-text-field>
            <!-- Finishes -->
            <v-select
              :items="finishes"
              label="Finish"
              placeholder="Pool Finish"
              class="mx-4"
              v-model="pool.finish"
            ></v-select>
            <!-- Pump Features -->
            <v-select
              v-model="pool.pumpFeatures"
              class="mx-4"
              label="Pump Features"
              multiple
              :items="pumpFeatures"
              v-if="pool.pump"
            >
              <!-- This just shows one feature name, then the number of remaining features -->
              <template v-slot:selection="{ item, index }">
                <v-chip v-if="index === 0">
                  <span>{{ item }}</span>
                </v-chip>
                <span v-if="index === 1" class="grey--text caption"
                  >+{{ pool.pumpFeatures.length - 1 }}</span
                >
              </template>
            </v-select>
            <!-- Chlorinator Features -->
            <v-select
              v-model="pool.chlorinatorFeatures"
              class="mx-4"
              label="Chlorinator Features"
              multiple
              :items="chlorinatorFeatures"
              v-if="pool.chlorinator"
            >
              <!-- This just shows one feature name, then the number of remaining features -->
              <template v-slot:selection="{ item, index }">
                <v-chip v-if="index === 0">
                  <span>{{ item }}</span>
                </v-chip>
                <span v-if="index === 1" class="grey--text caption"
                  >+{{ pool.chlorinatorFeatures.length - 1 }}</span
                >
              </template>
            </v-select>
          </v-col>
          <!-- Switches for pool features -->
          <v-col cols="6" md="4">
            <v-switch
              v-model="pool.inGround"
              inset
              class="mx-4"
              label="In Ground"
            ></v-switch>
            <v-switch
              v-model="pool.outdoors"
              inset
              class="mx-4"
              label="Outdoors"
            ></v-switch>
            <v-switch
              v-model="pool.spa"
              inset
              class="mx-4"
              label="Spa"
            ></v-switch>
            <v-switch
              v-model="pool.lights"
              inset
              class="mx-4"
              label="Lights"
            ></v-switch>
            <v-switch
              v-model="pool.heater"
              inset
              class="mx-4"
              label="Heater"
            ></v-switch>
          </v-col>
          <v-col cols="6" md="4">
            <v-switch
              v-model="pool.pump"
              inset
              class="mx-4"
              label="Pump"
            ></v-switch>
            <v-switch
              v-model="pool.chlorinator"
              inset
              class="mx-4"
              label="Chlorinator"
            ></v-switch>
            <v-switch
              v-model="pool.poolRX"
              inset
              class="mx-4"
              label="PoolRX"
            ></v-switch>
            <v-switch
              v-model="pool.acidInjector"
              inset
              class="mx-4"
              label="Acid Injector"
            ></v-switch>
          </v-col>
        </v-row>
        <v-card-actions>
          <!-- form actions -->
          <v-btn color="error" to="/">Cancel</v-btn>
          <v-spacer></v-spacer>
          <v-btn :disabled="$v.$invalid" type="submit" color="primary"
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
import { required, minLength, maxLength } from "vuelidate/lib/validators"

// @group Views
// Create a new Pool. Upon submit, pool object is saved to the backend
// and assigned to the current user.
// `Vuex Store - None`
export default {
  name: "PoolCreate",
  props: {
    editMode: {
      type: Boolean,
      default: false,
    },
  },
  data() {
    return {
      // @vuese
      // Pool object for vmodel
      pool: {},

      // @vuese
      // Options for pool finishes
      finishes: [
        "Plaster",
        "Exposed_Aggregate",
        "Polished_Aggregate",
        "Tile",
        "Quartz",
        "Fiberglass",
        "Plastic",
        "other",
      ],

      // @vuese
      // Options for pump features
      pumpFeatures: ["variableSpeed", "skimmer", "vacuum", "waterFeature"],

      // @vuese
      // Options for chlorinator features
      chlorinatorFeatures: ["salt", "tablet", "inline", "offline"],
    }
  },
  created() {
    // if page is in edit mode, replace the pool with the passed in pool
    // otherwise, use a fresh pool object
    if (this.editMode) {
      this.pool = this.$route.params.pool
    } else {
      this.reading = this.createFreshPoolObject()
    }
  },
  computed: {
    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    nameErrors() {
      const errors = []
      if (!this.$v.pool.name.$dirty) return errors
      !this.$v.pool.name.required && errors.push("Required")
      !this.$v.pool.name.minLength && errors.push("Minimum Length 2 Characters")
      !this.$v.pool.name.maxLength && errors.push("Maximum Length Exceeded")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    gallonsErrors() {
      const errors = []
      if (!this.$v.pool.gallons.$dirty) return errors
      !this.$v.pool.gallons.required && errors.push("Required")
      !this.$v.pool.gallons.maxLength && errors.push("Maximum Length Exceeded")
      return errors
    },

    // @vuese
    // Returns an array of errors, if there are errors caught by Vuelidate
    // otherwise, returns an empty array.
    // @type Array
    finishErrors() {
      const errors = []
      if (!this.$v.pool.finish.$dirty) return errors
      !this.$v.pool.finish.required && errors.push("Required")
      return errors
    },
  },
  methods: {
    // @vuese
    // Reset validation for Vuelidate
    resetValidation() {
      this.$v.$reset()
    },

    // @vuese
    // Create the pool on the backend, if there are no validation errors
    createPool() {
      this.$v.$touch()
      if (!this.$v.$invalid) {
        this.$store
          .dispatch("pool/addPool", this.pool)
          .then(() => this.$router.push({ name: "pool-show" }))
      }
    },

    // @vuese
    // Save the pool on the backend, if there are no validation errors
    savePool() {
      this.$v.$touch()
      if (!this.$v.$invalid) {
        this.$store
          .dispatch("pool/updatePool", this.pool)
          .then(() => this.$router.push({ name: "pool-show" }))
      }
    },

    // @vuese
    // Returns a fresh pool object
    // @type Object
    createFreshPoolObject() {
      const gallons = null
      const inGround = false
      const outdoors = false
      const finish = null
      const lights = false
      const heater = false
      const spa = false
      const pump = false
      const pumpFeatures = []
      const chlorinator = false
      const chlorinatorFeatures = []
      const acidInjector = false
      const poolRX = false

      return {
        gallons: gallons,
        inGround: inGround,
        finish: finish,
        lights: lights,
        heater: heater,
        spa: spa,
        pump: pump,
        pumpFeatures: pumpFeatures,
        chlorinator: chlorinator,
        chlorinatorFeatures: chlorinatorFeatures,
        acidInjector: acidInjector,
        poolRX: poolRX,
      }
    },
  },
  validations: {
    pool: {
      name: {
        required,
        minLength: minLength(2),
        maxLength: maxLength(24),
      },
      gallons: {
        required,
        maxLength: maxLength(15),
      },
      finish: {
        required,
      },
    },
  },
}
</script>
