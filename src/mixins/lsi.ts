// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"
import { mapState } from "vuex"

export default Vue.extend({
  methods: {
    lsi(reading, chemicals) {
      // need to add logic to only calculate if all of these values are present
      // otherwise it should return false
      let tempIndex = null
      let calIndex = null
      let alkIndex = null
      //let cyaIndex = null;
      let tdsIndex = null

      const temp = reading.temperature
      const ph = chemicals.ph.value
      const alkalinity = chemicals.alkalinity.value
      const cyanuric = chemicals.cyanuric.value
      const calcium = chemicals.calciumHardness.value
      const tds = chemicals.tds.value

      // calculate temperature index
      tempIndex =
        -0.0000005 * (temp * temp * temp) +
        0.00006 * (temp * temp) +
        0.0117 * temp -
        0.4116

      // calculate calciumHardness index
      calIndex = calcium == 0 ? 0 : 0.4341 * Math.log(calcium) - 0.3926

      // calculate alkalinity index
      alkIndex = this.getalkalinityIndex(ph, cyanuric, alkalinity)

      // calculate tds index
      tdsIndex = this.getTdsIndex(tds)

      const lsi = tempIndex + ph + alkIndex + calIndex - tdsIndex

      return lsi.toFixed(2)
    },
    getalkalinityIndex(ph, cyanuric, alkalinity) {
      let alk
      let factor

      if (ph == 6.5) factor = 0.11
      else if (ph == 6.6) factor = 0.132
      else if (ph == 6.7) factor = 0.154
      else if (ph == 6.8) factor = 0.176
      else if (ph == 6.9) factor = 0.198
      else if (ph == 7.0) factor = 0.22
      else if (ph == 7.1) factor = 0.24
      else if (ph == 7.2) factor = 0.26
      else if (ph == 7.3) factor = 0.28
      else if (ph == 7.4) factor = 0.3
      else if (ph == 7.5) factor = 0.315
      else if (ph == 7.6) factor = 0.33
      else if (ph == 7.7) factor = 0.34
      else if (ph == 7.8) factor = 0.35
      else if (ph == 7.9) factor = 0.535
      else if (ph == 8.0) factor = 0.36
      else if (ph == 8.1) factor = 0.36333
      else if (ph == 8.2) factor = 0.366667
      else if (ph == 8.3) factor = 0.37
      else if (ph == 8.4) factor = 0.373333
      else if (ph == 8.5) factor = 0.38

      cyanuric = cyanuric * factor

      const dif = alkalinity - cyanuric
      let logb
      if (dif <= 0) {
        alk = 0
      } else {
        logb = Math.log(dif)
        alk = 0.4341 * logb - 0.0074
      }

      return alk
    },
    getTdsIndex(tds) {
      if (tds <= 1000) return 12.1
      else if (tds > 1000 && tds < 1100) return 12.19
      else if (tds >= 1100 && tds < 1200) return 12.199
      else if (tds >= 1200 && tds < 1300) return 12.208
      else if (tds >= 1300 && tds < 1400) return 12.217
      else if (tds >= 1400 && tds < 1500) return 12.226
      else if (tds >= 1500 && tds < 1600) return 12.235
      else if (tds >= 1600 && tds < 1700) return 12.244
      else if (tds >= 1700 && tds < 1800) return 12.253
      else if (tds >= 1800 && tds < 1900) return 12.262
      else if (tds >= 1900 && tds < 2000) return 12.271
      else if (tds >= 2000 && tds < 2100) return 12.29
      else if (tds >= 2100 && tds < 2200) return 12.3
      else if (tds >= 2200 && tds < 2300) return 12.3
      else if (tds >= 2300 && tds < 2400) return 12.31
      else if (tds >= 2400 && tds < 2500) return 12.31
      else if (tds >= 2500 && tds < 2600) return 12.32
      else if (tds >= 2600 && tds < 2700) return 12.33
      else if (tds >= 2700 && tds < 2800) return 12.33
      else if (tds >= 2800 && tds < 2900) return 12.34
      else if (tds >= 2900 && tds < 3000) return 12.34
      else if (tds >= 3000 && tds < 3100) return 12.35
      else if (tds >= 3100 && tds < 3200) return 12.36
      else if (tds >= 3200 && tds < 3300) return 12.36
      else if (tds >= 3300 && tds < 3400) return 12.37
      else if (tds >= 3400 && tds < 3500) return 12.37
      else if (tds >= 3500 && tds < 3600) return 12.38
      else if (tds >= 3600 && tds < 3700) return 12.39
      else if (tds >= 3700 && tds < 3800) return 12.39
      else if (tds >= 3800 && tds < 3900) return 12.4
      else if (tds >= 3900 && tds < 4500) return 12.4
      else if (tds >= 4500) return 12.41
    },
  },
})
