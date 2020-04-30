<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Create New Reading</v-card-title>
      <v-row>
        <v-col cols="12" lg="4" sm="5">
          <v-form ref="newReadingForm">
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
          </v-form>
        </v-col>
        <v-col cols="12" lg="8" sm="7">
          <ChemicalsTable :chemicals="chemicals" :readonly="false" />
        </v-col>
      </v-row>
      <v-card-actions>
        <v-btn type="submit" color="primary">Submit</v-btn>
        <v-spacer></v-spacer>
        <v-btn color="error" @click="toHome">Cancel</v-btn>
      </v-card-actions>
    </v-card>
  </v-container>
</template>

<script>
// @ is an alias to /src
import { mapState, mapGetters } from "vuex";
import ChemicalsTable from "@/components/ChemicalsTable.vue";
import * as moment from "moment";
import { cloneDeep } from "lodash";

export default {
  name: "ReadingCreate",
  components: {
    ChemicalsTable
  },
  data() {
    return {
      reading: {
        id: null,
        date: null,
        values: {
          chlorine: {
            value: null
          }
        }
      },
      menu: false,
      chemicals: {},
      chlorine: 0
    };
  },
  created() {
    this.$store.dispatch("fetchLastPoolReading");
    this.reading.date = this.currentDate;
    this.chemicals = cloneDeep(this.getEmptyReadingObject);
  },
  computed: {
    currentDate() {
      return moment().format("YYYY-MM-DD");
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
    save(date) {
      this.$refs.menu.save(date);
    },
    createFreshReadingObject() {
      const id = null;
      const date = null;
      return {
        id: id,
        date: date,
        values: {}
      };
    },
    toHome() {
      this.$router.push("/");
    }
  }
};
</script>
