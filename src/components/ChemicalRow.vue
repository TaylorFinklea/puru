<template>
  <v-card :color="chemical.colorPrimary">
    <v-row>
      <v-col cols="2">
        <v-container>
          <h3>{{ chemical.abb }}</h3>
        </v-container>
      </v-col>
      <v-col cols="10">
        <v-img :src="require(`../assets/${chemical.image}.png`)" height="50">
          <v-slider
            class="mt-7 ml-2"
            v-model="chemical.value"
            :min="chemical.dataRange[0]"
            :max="chemical.dataRange[1]"
            step=".1"
            thumb-label="always"
            thumb-size="25"
            :thumb-color="
              chemicalInRange(chemical.value, chemical.targetRange)
                ? 'secondary'
                : 'red'
            "
            readonly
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
    }
  },
  methods: {
    chemicalInRange(value, range) {
      return value > range[0] && value < range[1];
    }
  }
};
</script>

<style lang="scss" scoped></style>
