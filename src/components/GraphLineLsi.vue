<template>
  <!-- Render the chart -->
  <apexchart type="area" :options="lsiOptions" :series="lsiSeries"></apexchart>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import VueApexCharts from "vue-apexcharts"

// @group Components
// Line Graph for displaying Lsi.
// Takes in the lsi object and uses it's values to display the graph.
// `Vuex Store - none`
export default {
  name: "GraphLineLsi",
  components: {
    apexchart: VueApexCharts,
  },
  props: {
    // Lsi object from a reading
    lsi: {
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
    // Vuex Store - none
    lsiSeries() {
      return [
        {
          name: "LSI Series",
          data: this.lsi.lsiSeries,
        },
      ]
    },
    // @vuese
    // Options used by Apex Charts. Returns object with settings for chart.
    // @type Object
    lsiOptions() {
      return {
        chart: {
          type: "area",
          animations: {
            enabled: false,
          },
          stacked: false,
          id: "lsi",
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
            text: "LSI",
          },
        },
        fill: {
          colors: ["#43A047"],
        },
        stroke: {
          colors: ["#388E3C"],
        },
        dataLabels: {
          enabled: false,
        },
        legend: {
          show: false,
        },
        markers: {
          size: 3,
          colors: ["#388E3C"],
        },
        title: {
          text: "LSI",
          align: "left",
        },
      }
    },
  },
}
</script>
