<template>
  <apexchart type="area" :options="lsiOptions" :series="lsiSeries"></apexchart>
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
    lsi: {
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
    lsiSeries() {
      return [
        {
          name: "LSI Series",
          data: this.lsi.lsiSeries
        }
      ]
    },
    lsiOptions() {
      return {
        chart: {
          type: "area",
          animations: {
            enabled: false
          },
          stacked: false,
          id: "lsi",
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
            text: "LSI"
          }
        },
        fill: {
          colors: ["#43A047"]
        },
        stroke: {
          colors: ["#388E3C"]
        },
        dataLabels: {
          enabled: false
        },
        legend: {
          show: false
        },
        markers: {
          size: 3,
          colors: ["#388E3C"]
        },
        title: {
          text: "LSI",
          align: "left"
        }
      }
    }
  }
})
</script>
