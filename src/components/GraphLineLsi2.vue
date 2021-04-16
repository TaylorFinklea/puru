<template>
  <!-- Render the chart -->
  <v-card>
    <v-card-title class="ml-4 pt-4">LSI</v-card-title>
    <chartist
      ratio="ct-minor-seventh"
      type="Line"
      :data="this.lsi"
      :options="chartOptions"
    ></chartist>
  </v-card>
  <!-- <chartist ratio="ct-major-second" type="Line" :data="chartData" :options="chartOptions"></chartist> -->
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck

// @group Components
// Line Graph for displaying Lsi.
// Takes in the lsi object and uses it's values to display the graph.
// `Vuex Store - none`
export default {
  name: "GraphLineLsi",
  // components: {
  //   apexchart: VueApexCharts,
  // },
  data() {
    return {
      chartOptions: {
        lineSmooth: true,
        fillHoles: true,
        plugins: [this.$chartist.plugins.tooltip()],
        // fullWidth: true,
        // axisY: {
        //   onlyInteger: true
        // },
        // height: 200
        // showArea: true
      },
    }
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
  },
}
</script>
<style scope></style>
<style>
.ct-series-a .ct-line {
  /* Set the colour of this series line */
  stroke: green;
  /* Control the thikness of your lines */
  stroke-width: 5px;
  /* Create a dashed line with a pattern */
  /* stroke-dasharray: 10px 20px; */
}
.ct-series-a .ct-point {
  stroke: black;
}
</style>
