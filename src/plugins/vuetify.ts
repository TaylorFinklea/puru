import Vue from "vue";
import Vuetify, { colors } from "vuetify/lib";

Vue.use(Vuetify);

export default new Vuetify({
  theme: {
    themes: {
      light: {
        primary: colors.teal.lighten1,
        secondary: colors.amber.lighten1,
        accent: colors.teal.darken4,
        anchor: colors.teal.darken4
      },
      dark: {
        primary: colors.teal.darken4,
        secondary: colors.amber.darken4,
        accent: colors.teal.lighten1,
        anchor: colors.teal.lighten4
      }
    }
  }
});
