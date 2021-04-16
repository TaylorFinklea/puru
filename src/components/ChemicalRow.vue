<template>
  <!-- Set background to the chemical's color -->
  <!-- <v-card :color="chemical.colorSecondary"> -->
  <v-card>
    <v-row class="flex-child">
      <v-col cols="2" sm="3" class="d-flex py-0">
        <!-- Card with the abbreviation of the chemical -->
        <v-card
          :color="chemical.colorPrimary"
          width="90"
          class="d-flex justify-center align-center"
        >
          <v-card-text class="d-flex title justify-center black--text">{{
            chemical.abb
          }}</v-card-text>
        </v-card>
      </v-col>
      <v-col cols="10" sm="9" class="py-0">
        <!-- I couldn't get the slilder to position correctly without this image tag, for some reason this works -->
        <!-- Should probably fix this so it's no longer needed -->
        <v-img height="55">
          <!-- Slider to visualize the value of the chemical -->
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

<script lang="ts">
// @group Components
// Renders a card to show the abbreviation of the chemical, followed by it's value on a silder.
// If the value is within the target range, the marker is the chemical's color.
// Otherwise, the marker will be red.
// `Vuex Store - none`
export default {
  name: "ChemicalRow",
  props: {
    // A single chemical from a reading
    chemical: {
      type: Object,
      required: true,
    },
    // Whether or not it should be read only, so the slider can't change the value
    readonly: {
      type: Boolean,
      required: true,
    },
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
}
</script>

<style lang="scss" scoped></style>
