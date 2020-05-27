<template>
  <v-card class="px-6 pb-6" flat>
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
import ChemicalRow from "@/components/ChemicalRow.vue";
import * as _ from "lodash";

export default {
  name: "ChemicalsTable",
  components: {
    ChemicalRow
  },
  props: {
    chemicals: {
      type: Object,
      required: true
    },
    readonly: {
      type: Boolean,
      required: true
    }
  },
  computed: {
    recordedChemicals() {
      return _.pickBy(this.chemicals, "recorded");
    }
  }
};
</script>

<style lang="scss" scoped></style>
