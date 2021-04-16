<template>
  <!-- Render the chart -->
  <v-card>
    <v-card-title class="ml-4 pt-4">{{ chemical.constants.name }}</v-card-title>
    <chartist
      ratio="ct-minor-seventh"
      type="Line"
      :data="this.chemical"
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
  name: "GraphLineChemical",
  // components: {
  //   apexchart: VueApexCharts,
  // },
  data() {
    return {
      chartOptions: {
        lineSmooth: true,
        fillHoles: true,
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
    // chemical object from a reading
    chemical: {
      type: Object,
      required: true,
    },
  },
}
</script>
<style scoped>
.ct-series-a .ct-line {
  /* Set the colour of this series line */
  stroke: red;
  /* Control the thikness of your lines */
  stroke-width: 5px;
  /* Create a dashed line with a pattern */
  /* stroke-dasharray: 10px 20px; */
}
.ct-series-a .ct-point {
  stroke: black;
}
</style>
