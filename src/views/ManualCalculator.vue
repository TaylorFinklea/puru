<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Manual Calculator</v-card-title>
      <v-card-title class="title">Chemicals</v-card-title>
      <v-row>
        <v-col
          class="px-10 py-0"
          cols="6"
          md="3"
          v-for="chemical in reading.values"
          :key="chemical.abb"
        >
          <v-text-field
            :label="chemical.name"
            v-model.number="chemical.value"
            type="number"
            :step="chemical.step"
            :min="chemical.dataRange[0]"
            :max="chemical.dataRange[1]"
            :color="chemical.colorPrimary"
          ></v-text-field>
        </v-col>
        <v-col cols="3"></v-col>
        <v-col cols="3"></v-col>
      </v-row>
      <v-card-title class="title">Pool</v-card-title>
      <v-row>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.pool.gallons"
            label="Gallons"
            color="cyan"
          ></v-text-field>
        </v-col>
        <v-col class="px-10 py-0" cols="6" md="3">
          <v-text-field
            v-model.number="reading.temperature"
            label="Temperature"
            color="red"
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
        <LsiReport :value="lsiValue" class="px-16" />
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
import Vue from "vue"
import { mapState } from "vuex"
import ChemicalReportCard from "@/components/ChemicalReportCard.vue"
import LsiReport from "@/components/LsiReport.vue"
import lsi from "@/mixins/lsi.ts"
import * as _ from "lodash"
import moment from "moment"

export default Vue.extend({
  name: "ManualCalculator",
  mixins: [lsi],
  data() {
    return {
      reading: {
        temperature: 0,
        pool: {
          gallons: 0,
          inGround: true,
          outdoors: true,
          poolRX: false,
          spa: false
        },
        values: {
          chlorine: {
            value: 0
          },
          combinedChlorine: {
            value: 0
          },
          ph: {
            value: 0
          },
          cyanuric: {
            value: 0
          },
          alkalinity: {
            value: 0
          },
          calciumHardness: {
            value: 0
          },
          sodium: {
            value: 0
          },
          tds: {
            value: 0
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
  computed: {
    formattedDate() {
      return moment({}).format("dddd, MMMM Do YYYY")
    },
    lsiValue() {
      return parseInt(this.lsi(this.reading, this.reading.values))
    },
    ...mapState("pool", ["chemicalConstants", "lsiConstants"])
  }
})
</script>
