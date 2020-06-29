<template>
  <v-container>
    <!-- Show an EditUser card for each user -->
    <EditUser v-for="user in allUsers" :key="user.username" :user="user" />
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"
import EditUser from "@/components/EditUser.vue"

// @group Views
// Displays page to edit user details, add/remove admins and enable/disable users.
// `Vuex Store - "user/allUsers"`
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
