<template>
  <apexchart
    type="area"
    :options="chemicalOptions"
    :series="chemicalSeries"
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
    chemical: {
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
    chemicalSeries() {
      return [
        {
          name: `${this.chemical.name} Series`,
          data: this.chemical.series
          //data: this.chemical.values
        }
      ]
    },
    chemicalOptions() {
      return {
        chart: {
          type: "area",
          animations: {
            enabled: false
          },
          stacked: false,
          id: this.chemical.abb,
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
          //categories: this.chemical.dates,
          type: "timedate"
        },
        theme: {
          mode: this.theme
        },
        yaxis: {
          min: this.chemical.constants.dataRange[0],
          //max: this.chemical.constants.dataRange[1],
          title: {
            text: "PPM"
          }
        },
        fill: {
          colors: [this.chemical.constants.colorSecondaryHex]
        },
        stroke: {
          colors: [this.chemical.constants.colorPrimaryHex]
        },
        dataLabels: {
          enabled: false
        },
        legend: {
          show: false
        },
        markers: {
          size: 3,
          colors: [this.chemical.constants.colorPrimaryHex]
        },
        title: {
          text: `${this.chemical.constants.name} (${this.chemical.constants.abb})`,
          align: "left"
        }
      }
    }
  }
})
</script>
