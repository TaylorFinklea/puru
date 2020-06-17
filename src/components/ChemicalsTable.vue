<template>
  <v-card class="px-6 pb-6" flat>
    <!-- Create a ChemicalRow for each recorded chemical -->
    <ChemicalRow
      v-for="chemical in recordedChemicals"
      :key="chemical.name"
      :chemical="chemical"
      :readonly="readonly"
      class="my-2"
    />
  </v-card>
</template>

<script>
import ChemicalRow from "@/components/ChemicalRow.vue"
import * as _ from "lodash"

// @group Components
// Renders a table of ChemicalRows.
// It passes a list of recorded chemicals to ChemicalRow and doesn't display any chemicals that weren't recorded.
// `Vuex Store - none`
export default {
  name: "ChemicalsTable",
  components: {
    ChemicalRow,
  },
  props: {
    // All chemicals from a reading, with their values and contants
    chemicals: {
      type: Object,
      required: true,
    },
    // Whether or not it should be read only, so the slider can't change the value
    readonly: {
      type: Boolean,
      required: true,
    },
  },
  computed: {
    //@vuese
    // Returns only the chemicals that were marked as recorded.
    // @type Object
    recordedChemicals() {
      return _.pickBy(this.chemicals, "recorded")
    },
  },
}
</script>

<style lang="scss" scoped></style>
