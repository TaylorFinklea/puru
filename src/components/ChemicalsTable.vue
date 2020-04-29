<template>
  <v-card>
    <ChemicalRow
      v-for="chemical in recordedChemicals"
      :key="chemical.name"
      :chemical="chemical"
    />
  </v-card>
</template>

<script>
import { mapState } from "vuex";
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
