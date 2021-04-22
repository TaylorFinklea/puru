<template>
  <v-container>
    <!-- <v-app-bar color="primary" dark app src="../assets/background.png"> -->
    <v-app-bar color="primary" dark app>
      <!-- Load background image -->
      <template v-slot:img="{ props }">
        <v-img
          v-bind="props"
          gradient="to top right, rgba(19,84,122,.5), rgba(128,208,199,.4)"
        ></v-img>
      </template>
      <!-- Left drawer icon if on small screen -->
      <v-app-bar-nav-icon
        class="hidden-md-and-up"
        @click="leftDrawer = !leftDrawer"
      ></v-app-bar-nav-icon>
      <!-- Make title a link to home -->
      <router-link :to="{ name: 'home' }" class="toolbar-title">
        <v-toolbar-title>Puru Pool Calculator</v-toolbar-title>
      </router-link>

      <v-spacer></v-spacer>

      <!-- Create a button for each item in links -->
      <v-btn
        v-for="link in links"
        :key="`${link.label}-header-link`"
        text
        raised
        :to="link.url"
        class="mt-1 hidden-sm-and-down"
        >{{ link.label }}</v-btn
      >
      <!-- Right Drawer Button-->
      <v-btn icon @click="rightDrawer = !rightDrawer">
        <v-icon>mdi-dots-vertical</v-icon>
      </v-btn>
    </v-app-bar>

    <!-- Left Navigation Drawer - only visible on small screens -->
    <v-navigation-drawer v-model="leftDrawer" app temporary>
      <v-list nav dense>
        <v-list-item-group v-model="leftGroup" active-class="secondary">
          <!-- Create button for each item in links -->
          <v-list-item
            v-for="link in links"
            :key="`${link.label}-leftDrawer-link`"
            :to="link.url"
          >
            <v-list-item-icon>
              <v-icon v-text="link.icon"></v-icon>
            </v-list-item-icon>
            <v-list-item-title v-text="link.label"></v-list-item-title>
          </v-list-item>
        </v-list-item-group>
      </v-list>
    </v-navigation-drawer>

    <!-- Right Navigation Drawer -->
    <v-navigation-drawer app v-model="rightDrawer" temporary mini-variant right>
      <v-list nav expand>
        <!-- Login/Logout -->
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn v-on="on" @click="logout" icon>
              <v-icon>{{ iconLogInOut }}</v-icon>
            </v-btn>
          </template>
          <span>{{ labelLogInOut }}</span>
        </v-tooltip>

        <!-- Account -->
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn v-on="on" :to="{ name: 'account' }" icon>
              <v-icon>mdi-account</v-icon>
            </v-btn>
          </template>
          <span>Account Settings</span>
        </v-tooltip>

        <!-- Admin -->
        <v-tooltip :key="`showAdmin_${showAdmin}`" bottom>
          <template v-slot:activator="{ on }">
            <v-btn v-if="showAdmin" v-on="on" :to="{ name: 'admin' }" icon>
              <v-icon>mdi-cog</v-icon>
            </v-btn>
          </template>
          <span>Admin Settings</span>
        </v-tooltip>
      </v-list>
      <v-spacer></v-spacer>

      <v-list nav expand>
        <!-- Pool Show -->
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn v-on="on" :to="{ name: 'pool-show' }" icon>
              <v-icon>mdi-pool</v-icon>
            </v-btn>
          </template>
          <span>Manage Pools</span>
        </v-tooltip>

        <!-- Manual Calculator -->
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn v-on="on" :to="{ name: 'calculator' }" icon>
              <v-icon>mdi-calculator</v-icon>
            </v-btn>
          </template>
          <span>Manual Calculator</span>
        </v-tooltip>

        <!-- Toggle Theme -->
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn v-on="on" @click="toggleTheme" icon>
              <v-icon>mdi-invert-colors</v-icon>
            </v-btn>
          </template>
          <span>Toggle Theme</span>
        </v-tooltip>
      </v-list>
    </v-navigation-drawer>
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import Parse from "parse"
import { mapState } from "vuex"

// @group Components
// App Bar for Application. Displays site name and navigation.
// `Vuex Store - "user/currentUser`
export default {
  name: "AppBar",
  data() {
    return {
      // @vuese
      // Links for nagivation
      links: [
        {
          label: "Home",
          // needs to be "/" or else naviation doesn't work right
          url: "/",
          icon: "mdi-waves",
        },
        {
          label: "Dashboard",
          url: { name: "dashboard" },
          icon: "mdi-view-dashboard-variant",
        },
        {
          label: "New Dash",
          url: { name: "newdashboard" },
          icon: "mdi-view-dashboard-variant",
        },
        {
          label: "History",
          url: { name: "history" },
          icon: "mdi-chart-areaspline",
        },
      ],
      // @vuese
      // Switch for whether drawer is visible or not
      rightDrawer: false,
      // @vuese
      // Switch for whether drawer is visible or not
      leftDrawer: false,
      // @vuese
      // Used by v-list-item-group
      rightGroup: 1,
      // @vuese
      // Used by v-list-item-group
      leftGroup: 1,
    }
  },
  mounted() {
    // If the theme exists in local storage, set it to that value. Otherwise default to light.
    const theme = localStorage.getItem("darkTheme")
    if (theme) {
      if (theme == "true") this.$vuetify.theme.dark = true
      else this.$vuetify.theme.dark = false
    }
  },
  methods: {
    // @vuese
    // When a user clicks the icon in the right nav drawer.
    // Toggle the theme and set the local storage variable.
    toggleTheme(): void {
      this.$vuetify.theme.dark = !this.$vuetify.theme.dark
      localStorage.setItem("darkTheme", this.$vuetify.theme.dark.toString())
    },
    // @vuese
    // When a user clicks the icon in the right nav drawer.
    // Log out the user from parse and clear local storage.
    logout(): void {
      localStorage.clear()
      this.$store.dispatch("user/logout")
      this.$router.push({ name: "login" })
    },
  },
  computed: {
    //@vuese
    // Change logout icon depending on whether or not the user is logged in
    // @type String
    iconLogInOut() {
      return this.currentUser ? "mdi-logout-variant" : "mdi-login-variant"
    },
    //@vuese
    // Change logout label depending on whether or not the user is logged in
    // @type String
    labelLogInOut() {
      return this.currentUser ? "Logout" : "Login"
    },
    // @vuese
    // Whether or not to show the admin link
    showAdmin() {
      if (this.currentUser) return this.currentUser.Privs.isAdmin
      else return false
    },
    ...mapState("user", ["currentUser"]),
  },
}
</script>
<style scoped>
/* 
allows the title to be clicked as a link
*/
.toolbar-title {
  color: inherit;
  text-decoration: inherit;
}
</style>
