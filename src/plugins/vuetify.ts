// comment out the below line to use the cdn instead
import "@mdi/font/css/materialdesignicons.css"
import Vue from "vue"
import Vuetify, { colors } from "vuetify/lib"

Vue.use(Vuetify)

export default new Vuetify({
  theme: {
    options: {
      customProperties: true,
    },
    themes: {
      light: {
        // primary: colors.teal.lighten1,
        primary: colors.teal.darken1,
        secondary: colors.amber.darken3,
        accent: colors.teal.darken4,
        anchor: colors.teal.darken4,
      },
      dark: {
        primary: colors.teal.darken4,
        secondary: colors.amber.darken4,
        accent: colors.teal.lighten1,
        anchor: colors.teal.lighten4,
      },
    },
  },
})
