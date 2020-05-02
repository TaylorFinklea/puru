<template>
  <v-container>
    <v-card>
      <v-card-title class="headline">Dashboard</v-card-title>
      <v-row>
        <v-col cols="6">
          <h1 style="color: var(--v-primary-base)">Hey</h1>
          <ejs-chart id="container"></ejs-chart>
        </v-col>
        <v-col cols="6">
          <ejs-lineargauge orientation="Horizontal" :tooltip="tooltip">
            <e-axes>
              <e-axis
                :minimum="chemicalConstants.chlorine.dataRange[0]"
                :maximum="chemicalConstants.chlorine.dataRange[1]"
                step="1"
                :ranges="chlorineRange"
              >
                <e-pointers>
                  <e-pointer
                    color=""
                    placement="Near"
                    value="1.8"
                    markerType="Triangle"
                  ></e-pointer>
                </e-pointers>
              </e-axis>
            </e-axes>
          </ejs-lineargauge>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
// @ is an alias to /src
import Vue from "vue";
import { mapState } from "vuex";
import {
  LinearGaugePlugin,
  GaugeTooltip
} from "@syncfusion/ej2-vue-lineargauge";
import { ChartPlugin } from "@syncfusion/ej2-vue-charts";

Vue.use(LinearGaugePlugin);

export default {
  name: "Dashboard",
  data() {
    return {
      page: 1,
      tooltip: {
        enable: true
      }
    };
  },
  provide: {
    lineargauge: [GaugeTooltip]
  },
  created() {
    this.$store.dispatch("fetchPoolHistory", { page: this.page });
  },
  computed: {
    chlorineRange() {
      return this.getChemicalRange("chlorine");
    },
    cssProps() {
      return {
        primarycolor: this.$vuetify.theme.primary
      };
    },
    ...mapState(["poolHistory", "totalHistory", "perPage", "chemicalConstants"])
  },
  methods: {
    getChemicalRange(chemical) {
      const ranges = [
        {
          start: this.chemicalConstants[chemical].dataRange[0],
          end: this.chemicalConstants[chemical].targetRange[0],
          startWidth: 20,
          endWidth: 20,
          color: "primary"
        },
        {
          start: this.chemicalConstants[chemical].targetRange[0],
          end: this.chemicalConstants[chemical].targetRange[1],
          startWidth: 20,
          endWidth: 20,
          color: this.chemicalConstants[chemical].colorPrimary
        },
        {
          start: this.chemicalConstants[chemical].targetRange[1],
          end: this.chemicalConstants[chemical].dataRange[1],
          startWidth: 20,
          endWidth: 20,
          color: "--v-primary-base"
        }
      ];
      return ranges;
    }
  }
};
</script>
