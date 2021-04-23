<template>
  <!-- Set background to the chemical's color -->
  <!-- <v-card :color="chemical.colorSecondary"> -->
  <v-card>
    <chartist
      ratio="ct-minor-seventh"
      :data="series"
      :options="chartOptions"
      :type="Pie"
    />
  </v-card>
</template>

<script lang="ts">
// @group Components
// Renders a card to show the abbreviation of the chemical, followed by it's value on a silder.
// If the value is within the target range, the marker is the chemical's color.
// Otherwise, the marker will be red.
// `Vuex Store - none`
export default {
  name: "ChemicalGauge",
  props: {
    // A single chemical from a reading
    chemical: {
      type: Object,
      required: true,
    },
  },
  data() {
    return {
      chartOptions: {
        donut: true,
        donutWidth: 60,
        startAngle: 270,
        total: 200,
        showLabel: true,

        // fullWidth: true,
        // axisY: {
        //   onlyInteger: true
        // },
        // height: 200
        // showArea: true
      },
    }
  },
  methods: {
    //@vuese
    // Used to determine whether or not the chemical value is within the recommended range
    // @arg Value (`String`) - the chemical's value
    // @arg Range (`Array`) - the recommended range of the chemical. [0] is low, [1] is high
    chemicalInRange(value, range) {
      return value >= range[0] && value <= range[1]
    },
  },
  computed: {
    series() {
      const series = []
      series.push(this.chemical.targetRange[0])
      series.push(this.chemical.value)
      series.push(this.chemical.targetRange[1])
      return series
    },
  },
}
</script>

<style lang="scss" scoped></style>
