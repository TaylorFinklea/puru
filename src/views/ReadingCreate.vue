<template>
  <v-container>
    <v-card>
      <v-card-title v-if="!editMode" class="headline"
        >Create New Reading</v-card-title
      >
      <v-card-title v-if="editMode" class="headline">Edit Reading</v-card-title>
      <v-row>
        <v-col cols="12" lg="4" sm="5">
          <!-- NEW MODE -->
          <v-form
            ref="newReadingForm"
            v-if="!editMode"
            @submit.prevent="createReading"
          >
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
            <v-text-field
              type="number"
              step=".1"
              v-model.number="reading.temperature"
              label="Temperature °F"
              prepend-icon="mdi-thermometer"
              placeholder="Pool Temperature"
            ></v-text-field>
            <v-text-field
              type="number"
              step="1"
              v-model.number="phReagent"
              label="pH Reagent"
              prepend-icon="mdi-water"
              placeholder="Drops of pH Reagent"
            ></v-text-field>
            <v-text-field
              v-for="chemical in chemicals"
              v-model="chemical.value"
              :key="chemical.abb"
              type="number"
              :step="chemical.step"
              :label="chemical.abb"
              prepend-icon="mdi-circle-double"
              :placeholder="chemical.name"
              :color="chemical.colorPrimary"
              @change="chemical.recorded = true"
            ></v-text-field>
            <v-card-actions>
              <v-btn :disabled="$v.invalid" type="submit" color="primary"
                >Submit</v-btn
              >
              <v-spacer></v-spacer>
              <v-btn color="error" to="/">Cancel</v-btn>
            </v-card-actions>
          </v-form>
          <!-- EDIT MODE -->
          <v-form
            ref="newReadingForm"
            v-if="editMode"
            @submit.prevent="saveReading"
          >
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
            <v-text-field
              type="number"
              step=".1"
              v-model.number="reading.temperature"
              label="Temperature °F"
              prepend-icon="mdi-thermometer"
              placeholder="Pool Temperature"
            ></v-text-field>
            <v-text-field
              type="number"
              step="1"
              v-model.number="phReagent"
              label="pH Reagent"
              prepend-icon="mdi-water"
              placeholder="Drops of pH Reagent"
            ></v-text-field>
            <v-text-field
              v-for="chemical in chemicals"
              v-model="chemical.value"
              :key="chemical.abb"
              type="number"
              :step="chemical.step"
              :label="chemical.abb"
              prepend-icon="mdi-circle-double"
              :placeholder="chemical.name"
              :color="chemical.colorPrimary"
              @change="chemical.recorded = true"
            ></v-text-field>
            <v-card-actions>
              <v-btn :disabled="$v.invalid" type="submit" color="primary"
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
        </v-col>
        <v-col cols="12" lg="8" sm="7">
          <ChemicalsTable :chemicals="chemicals" :readonly="false" />
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
// @ is an alias to /src
import { required } from "vuelidate/lib/validators";
import { mapState, mapGetters } from "vuex";
import ChemicalsTable from "@/components/ChemicalsTable.vue";
import * as moment from "moment";
import * as _ from "lodash";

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
      phReagent: null
    };
  },
  validations: {
    reading: {
      date: {
        required,
        isUnique(value) {
          if (this.editMode) {
            const result = this.$store.getters.getExistingReading(value);
            if (result) {
              if (result.objectId === this.reading.objectId) {
                return true;
              } else {
                return false;
              }
            }
          }
          return this.$store.getters.getExistingReading(value) ? false : true;
        }
      }
    }
  },
  created() {
    this.$store.dispatch("fetchLastPoolReading");
    // Fetch pool history so we can see if there is already a reading on the date selected
    this.$store.dispatch("fetchPoolHistory");
    if (this.editMode) {
      this.reading = this.$route.params.reading;
      this.chemicals = this.reading.values;
      this.phReagent = this.reading.values.ph.reagent;
    } else {
      this.reading = this.createFreshReadingObject();
      this.reading.date = this.currentDate;
      this.chemicals = _.cloneDeep(this.getEmptyReadingObject);
    }
  },
  computed: {
    currentDate() {
      return moment().format("YYYY-MM-DD");
    },
    recordedChemicals() {
      return _.pickBy(this.chemicals, "recorded");
    },
    dateErrors() {
      const errors = [];
      if (!this.$v.reading.date.$dirty) return errors;
      !this.$v.reading.date.isUnique &&
        errors.push("There is already a reading on this date");
      return errors;
    },
    ...mapState(["lastPoolReading"]),
    ...mapGetters(["getEmptyReadingObject"])
  },
  watch: {
    menu(val) {
      val && setTimeout(() => (this.$refs.picker.activePicker = "YEAR"));
    }
  },
  methods: {
    createReading() {
      //this.reading.values = _.cloneDeep(this.recordedChemicals);
      this.$v.$touch();
      if (!this.$v.$invalid) {
        const chems = {};
        _.forOwn(this.chemicals, function(value, key) {
          chems[key] = {
            value: value.value,
            recorded: value.recorded
          };
        });
        this.reading.values = chems;
        this.reading.values.ph.reagent = this.phReagent;

        this.$store
          .dispatch("addPoolReading", this.reading)
          .then(() => this.$router.push({ name: "home" }));
      }
    },
    saveReading() {
      const chems = {};
      _.forOwn(this.chemicals, function(value, key) {
        chems[key] = {
          value: value.value,
          recorded: value.recorded
        };
      });
      this.reading.values = chems;
      this.reading.values.ph.reagent = this.phReagent;

      this.$store.dispatch("updatePoolReading", this.reading).then(() =>
        this.$router.push({
          name: "reading-show",
          params: { objectId: String(this.reading.objectId) }
        })
      );
    },
    save(date) {
      this.$refs.menu.save(date);
    },
    createFreshReadingObject() {
      const id = null;
      const date = null;
      const temperature = null;

      return {
        id: id,
        date: date,
        temperature: temperature,
        values: {}
      };
    }
  }
};
</script>
