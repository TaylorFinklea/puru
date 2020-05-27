<template>
  <v-card :color="chemical.colorSecondary">
    <v-row class="flex-child">
      <v-col cols="2" class="d-flex py-0">
        <v-card
          :color="chemical.colorPrimary"
          width="90"
          class="d-flex justify-center align-center"
        >
          <v-card-text class="d-flex title justify-center">{{
            chemical.abb
          }}</v-card-text>
        </v-card>
      </v-col>
      <v-col cols="10" class="py-0">
        <v-img height="55">
          <v-slider
            class="mt-8 ml-2"
            v-model="chemical.value"
            :min="chemical.dataRange[0]"
            :max="chemical.dataRange[1]"
            :step="chemical.step"
            :color="chemical.colorPrimary"
            :track-fill-color="
              chemicalInRange(chemical.value, chemical.targetRange)
                ? chemical.colorAccent
                : 'red accent-4'
            "
            track-color="accent"
            thumb-label="always"
            thumb-size="29"
            :thumb-color="
              chemicalInRange(chemical.value, chemical.targetRange)
                ? chemical.colorAccent
                : 'red accent-4'
            "
            :readonly="readonly"
          ></v-slider>
        </v-img>
      </v-col>
    </v-row>
  </v-card>
</template>

<script>
import { mapState } from "vuex";
export default {
  name: "ChemicalRow",
  props: {
    chemical: {
      type: Object,
      required: true
    },
    readonly: {
      type: Boolean,
      required: true
    }
  },
  methods: {
    chemicalInRange(value, range) {
      return value >= range[0] && value <= range[1];
    }
  }
};
</script>

<style lang="scss" scoped></style>
