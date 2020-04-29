<template>
  <v-card>
    <ChemicalRow
      v-for="chemical in chemicals"
      :key="chemical.name"
      :chemical="chemical"
    />
  </v-card>
</template>

<script>
import { mapState } from "vuex";
import ChemicalRow from "@/components/ChemicalRow.vue";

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
  }
};
</script>

<style lang="scss" scoped></style>
