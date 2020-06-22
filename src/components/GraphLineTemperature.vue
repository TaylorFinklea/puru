<template>
  <!-- Render the chart -->
  <apexchart
    type="area"
    :options="temperatureOptions"
    :series="temperatureSeries"
  ></apexchart>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import VueApexCharts from "vue-apexcharts"

// @group Components
// Line Graph for displaying Temperature.
// Takes in the temperature and uses it's values to display the graph.
// `Vuex Store - none`
export default {
  name: "GraphLineTemperature",
  components: {
    apexchart: VueApexCharts,
  },
  props: {
    // Temperature from a reading
    temperature: {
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
    temperatureSeries() {
      return [
        {
          name: "Temperature Series",
          data: this.temperature.tempSeries,
        },
      ]
    },
    // @vuese
    // Options used by Apex Charts. Returns object with settings for chart.
    // @type Object
    temperatureOptions() {
      return {
        chart: {
          type: "area",
          animations: {
            enabled: false,
          },
          stacked: false,
          id: "temperature",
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
          type: "timedate",
        },
        theme: {
          mode: this.theme,
        },
        yaxis: {
          //max: this.chemical.constants.dataRange[1],
          title: {
            text: "°F",
          },
        },
        fill: {
          colors: ["#FF0000"],
        },
        stroke: {
          colors: ["#FF0000"],
        },
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        markers: {
          size: 3,
          colors: ["#FF0000"],
        },
        title: {
          text: "Temperature",
          align: "left",
        },
      }
    },
  },
}
</script>
