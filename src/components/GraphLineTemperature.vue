<template>
  <apexchart
    type="area"
    :options="temperatureOptions"
    :series="temperatureSeries"
  ></apexchart>
</template>

<script>
// @ is an alias to /src
import Vue from "vue"
import VueApexCharts from "vue-apexcharts"

export default Vue.extend({
  name: "GraphLine",
  components: {
    apexchart: VueApexCharts
  },
  props: {
    temperature: {
      type: Object,
      required: true
    }
  },
  computed: {
    theme() {
      if (this.$vuetify.theme.dark) {
        return "dark"
      } else {
        return "light"
      }
    },
    temperatureSeries() {
      return [
        {
          name: "Temperature Series",
          data: this.temperature.tempSeries
        }
      ]
    },
    temperatureOptions() {
      return {
        chart: {
          type: "area",
          animations: {
            enabled: false
          },
          stacked: false,
          id: "temperature",
          zoom: {
            type: "x",
            enabled: false,
            autoScaleYaxis: true
          },
          toolbar: {
            autoSelected: "zoom",
            show: false
          }
        },
        xaxis: {
          type: "timedate"
        },
        theme: {
          mode: this.theme
        },
        yaxis: {
          //max: this.chemical.constants.dataRange[1],
          title: {
            text: "°F"
          }
        },
        fill: {
          colors: ["#FF0000"]
        },
        stroke: {
          colors: ["#FF0000"]
        },
        dataLabels: {
          enabled: false
        },
        legend: {
          show: false
        },
        markers: {
          size: 3,
          colors: ["#FF0000"]
        },
        title: {
          text: "Temperature",
          align: "left"
        }
      }
    }
  }
})
</script>
