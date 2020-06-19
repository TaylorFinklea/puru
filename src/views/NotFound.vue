<template>
  <v-card>
    <v-card-title class="headline">This is not the way...</v-card-title>
    <v-img height="300" src="../assets/notfound.jpg" contain />
    <v-card-text>{{ resource }} not found</v-card-text>
    <router-link to="/">Back to the home page</router-link>
  </v-card>
</template>

<script lang="ts">
// @group Views
// Standard 404 page, with a link back to the home page.
export default {
  props: {
    // The resource the user was trying to access
    resource: {
      type: String,
      required: true,
      default: "Page",
    },
  },
}
</script>
