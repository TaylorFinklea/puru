<template>
  <v-card :color="reading.colorSecondary" class="mb-5">
    <v-card-text class="title">Recommendation</v-card-text>
  </v-card>
</template>

<script lang="ts">
import Vue from "vue";
import Parse from "parse";
export default Vue.extend({
  props: {
    reading: {
      type: Object,
      required: true
    }
  }
});
</script>
