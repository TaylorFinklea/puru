<template>
  <!-- Render the chart -->
  <apexchart
    type="area"
    :options="chemicalOptions"
    :series="chemicalSeries"
  ></apexchart>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import VueApexCharts from "vue-apexcharts"

// @group Components
// Line Graph for displaying Chemicals dynamically.
// Takes in the chemical and uses it's values to display the graph.
// `Vuex Store - none`
export default {
  name: "GraphLineChemical",
  components: {
    apexchart: VueApexCharts,
  },
  props: {
    // A single chemical from a reading
    chemical: {
      type: Object,
      required: true,
    },
  },
  computed: {
    // @vuese
    // Used to set the Apex Charts theme to either dark or light.
    // Gets its value from Vuetify
    // @type String
    theme() {
      if (this.$vuetify.theme.dark) {
        return "dark"
      } else {
        return "light"
      }
    },
    // @vuese
    // Used by Apex Charts to display the series. Returns an object with the series data.
    // @type Object
    chemicalSeries() {
      return [
        {
          name: `${this.chemical.name} Series`,
          data: this.chemical.series,
        },
      ]
    },
    // @vuese
    // Options used by Apex Charts. Returns object with settings for chart.
    // @type Object
    chemicalOptions() {
      return {
        chart: {
          type: "area",
          stacked: false,
          id: this.chemical.abb,
          zoom: {
            type: "x",
            enabled: false,
            autoScaleYaxis: true,
          },
          toolbar: {
            autoSelected: "zoom",
            show: false,
          },
        },

        xaxis: {
          //categories: this.chemical.dates,
          type: "timedate",
        },
        theme: {
          mode: this.theme,
        },
        yaxis: {
          min: this.chemical.constants.dataRange[0],
          //max: this.chemical.constants.dataRange[1],
          title: {
            text: "PPM",
          },
        },
        fill: {
          colors: [this.chemical.constants.colorSecondaryHex],
        },
        stroke: {
          colors: [this.chemical.constants.colorPrimaryHex],
        },
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        markers: {
          size: 3,
          colors: [this.chemical.constants.colorPrimaryHex],
        },
        title: {
          text: `${this.chemical.constants.name} (${this.chemical.constants.abb})`,
          align: "left",
        },
      }
    },
  },
}
</script>
