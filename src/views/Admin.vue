<template>
  <v-container>
    <EditUser v-for="user in allUsers" :key="user.username" :user="user" />
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"
import EditUser from "@/components/EditUser.vue"

export default {
  name: "Admin",
  components: {
    EditUser,
  },
  computed: {
    ...mapState("user", ["allUsers"]),
  },
}
</script>

<style></style>
