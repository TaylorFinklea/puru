<template>
  <v-container>
    <v-app-bar color="primary" dark app src="../assets/background.png">
      <template v-slot:img="{ props }">
        <v-img
          v-bind="props"
          gradient="to top right, rgba(19,84,122,.5), rgba(128,208,199,.4)"
        ></v-img>
      </template>

      <v-app-bar-nav-icon
        class="hidden-md-and-up"
        @click="leftDrawer = !leftDrawer"
      ></v-app-bar-nav-icon>
      <router-link to="/" class="toolbar-title">
        <v-toolbar-title>Puru Pool Calculator</v-toolbar-title>
      </router-link>

      <v-spacer></v-spacer>
      <v-btn
        v-for="link in links"
        :key="`${link.label}-header-link`"
        text
        raised
        :to="link.url"
        class="mt-1 hidden-sm-and-down"
        >{{ link.label }}</v-btn
      >
      <v-btn icon @click="rightDrawer = !rightDrawer">
        <v-icon>mdi-dots-vertical</v-icon>
      </v-btn>
    </v-app-bar>

    <v-navigation-drawer app v-model="rightDrawer" temporary mini-variant right>
      <v-list nav expand>
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn v-on="on" @click="logout" icon>
              <v-icon>{{ iconLogInOut }}</v-icon>
            </v-btn>
          </template>
          <span>{{ labelLogInOut }}</span>
        </v-tooltip>
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn v-on="on" :to="{ name: 'pool-show' }" icon>
              <v-icon>mdi-pool</v-icon>
            </v-btn>
          </template>
          <span>Manage Pools</span>
        </v-tooltip>
        <v-tooltip bottom>
          <template v-slot:activator="{ on }">
            <v-btn v-on="on" :to="{ name: 'calculator' }" icon>
              <v-icon>mdi-calculator</v-icon>
            </v-btn>
          </template>
          <span>Manual Calculator</span>
        </v-tooltip>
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

    <v-navigation-drawer v-model="leftDrawer" app temporary>
      <v-list nav dense>
        <v-list-item-group v-model="leftGroup" active-class="secondary">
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
  </v-container>
</template>

<script lang="ts">
// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import Parse from "parse"

// App Bar for Application. Displays site name and navigation.
export default {
  name: "AppBar",
  data() {
    return {
      // @vuese
      // Links for nagivation
      links: [
        {
          label: "Home",
          url: { name: "home" },
          icon: "mdi-waves",
        },
        {
          label: "Dashboard",
          url: { name: "dashboard" },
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
    iconLogInOut() {
      return this.currentUser ? "mdi-logout-variant" : "mdi-login-variant"
    },
    labelLogInOut() {
      return this.currentUser ? "Logout" : "Login"
    },
    currentUser() {
      return JSON.parse(localStorage.getItem("Parse/purucalc/currentUser"))
    },
  },
}
</script>
<style scoped>
.toolbar-title {
  color: inherit;
  text-decoration: inherit;
}
</style>
