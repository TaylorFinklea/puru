// suppressing ts errors for now until vue 3
//@ts-nocheck
import Vue from "vue"

export default Vue.extend({
  methods: {
    lsi(reading, chemicals) {
      // need to add logic to only calculate if all of these values are present
      // otherwise it should return false
      console.log(reading)
      console.log(chemicals)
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

      //     for (const factor of this.lsiConstants.factorTemperature) {
      //       if (factor.temp - this.reading.temperature >= 0) {
      //         tempIndex = factor.index;
      //         break;
      //       } else {
      //         tempIndex = 1.0;
      //       }
      //     }

      // calculate calciumHardness index
      calIndex = calcium == 0 ? 0 : 0.4341 * Math.log(calcium) - 0.3926
      //for (const factor of this.lsiConstants.factorCalcium) {
      //  if (factor.ppm - this.reading.values.calciumHardness.value >= 0) {
      //    calIndex = factor.index;
      //    break;
      //  } else {
      //    calIndex = 3.0;
      //  }
      //}

      // calculate alkalinity index
      alkIndex = this.getalkalinityLsiVal(ph, cyanuric, alkalinity)
      //for (const factor of this.lsiConstants.factorAlkalinity) {
      //  if (factor.ppm - this.reading.values.alkalinity.value >= 0) {
      //    alkIndex = factor.index;
      //    break;
      //  } else {
      //    alkIndex = 3.0;
      //  }
      //}

      // calculate cyanuric index
      //for (const factor of this.lsiConstants.factorCyanuric) {
      //  // instead of this, look at the pool and determine if it needs CYA or not (outdoor vs indoor)
      //  if (!this.reading.values.cyanuric.value) {
      //    cyaIndex = 0;
      //  } else {
      //    if (factor.ph - this.reading.values.ph.value >= 0) {
      //      cyaIndex = factor.index;
      //      break;
      //    } else {
      //      cyaIndex = 0.4;
      //    }
      //  }
      //}

      // calculate tds index
      tdsIndex = this.getSaltLsiVal(tds)
      //for (const factor of this.lsiConstants.factorTDS) {
      //  if (this.reading.values.tds.value < 1000) {
      //    tdsIndex = 12.1;
      //  } else {
      //    if (factor.ppm - this.reading.values.tds.value >= 0) {
      //      tdsIndex = factor.index;
      //      break;
      //    } else {
      //      tdsIndex = 12.5;
      //    }
      //  }
      //}
      // const lsi =
      //   (this.reading.values.ph.value +
      //   tempIndex +
      //   calIndex +
      //   (alkIndex - cyaIndex)) -
      //   tdsIndex;

      const lsi = tempIndex + ph + alkIndex + calIndex - tdsIndex

      return lsi.toFixed(2)
    },
    getalkalinityLsiVal(pHVal, cyanuric, alkalinity) {
      let resalkalinity
      let randomNum
      if (pHVal == 6.5) randomNum = 0.11
      else if (pHVal == 6.6) randomNum = 0.132
      else if (pHVal == 6.7) randomNum = 0.154
      else if (pHVal == 6.8) randomNum = 0.176
      else if (pHVal == 6.9) randomNum = 0.198
      else if (pHVal == 7.0) randomNum = 0.22
      else if (pHVal == 7.1) randomNum = 0.24
      else if (pHVal == 7.2) randomNum = 0.26
      else if (pHVal == 7.3) randomNum = 0.28
      else if (pHVal == 7.4) randomNum = 0.3
      else if (pHVal == 7.5) randomNum = 0.315
      else if (pHVal == 7.6) randomNum = 0.33
      else if (pHVal == 7.7) randomNum = 0.34
      else if (pHVal == 7.8) randomNum = 0.35
      else if (pHVal == 7.9) randomNum = 0.535
      else if (pHVal == 8.0) randomNum = 0.36
      else if (pHVal == 8.1) randomNum = 0.36333
      else if (pHVal == 8.2) randomNum = 0.366667
      else if (pHVal == 8.3) randomNum = 0.37
      else if (pHVal == 8.4) randomNum = 0.373333
      else if (pHVal == 8.5) randomNum = 0.38

      cyanuric = cyanuric * randomNum

      const diff = alkalinity - cyanuric
      let logb
      if (diff <= 0) {
        resalkalinity = 0
      } else {
        logb = Math.log(diff)
        resalkalinity = 0.4341 * logb - 0.0074
      }

      return resalkalinity
    },
    getSaltLsiVal(salt) {
      if (salt <= 1000) return 12.1
      else if (salt > 1000 && salt < 1100) return 12.19
      else if (salt >= 1100 && salt < 1200) return 12.199
      else if (salt >= 1200 && salt < 1300) return 12.208
      else if (salt >= 1300 && salt < 1400) return 12.217
      else if (salt >= 1400 && salt < 1500) return 12.226
      else if (salt >= 1500 && salt < 1600) return 12.235
      else if (salt >= 1600 && salt < 1700) return 12.244
      else if (salt >= 1700 && salt < 1800) return 12.253
      else if (salt >= 1800 && salt < 1900) return 12.262
      else if (salt >= 1900 && salt < 2000) return 12.271
      else if (salt >= 2000 && salt < 2100) return 12.29
      else if (salt >= 2100 && salt < 2200) return 12.3
      else if (salt >= 2200 && salt < 2300) return 12.3
      else if (salt >= 2300 && salt < 2400) return 12.31
      else if (salt >= 2400 && salt < 2500) return 12.31
      else if (salt >= 2500 && salt < 2600) return 12.32
      else if (salt >= 2600 && salt < 2700) return 12.33
      else if (salt >= 2700 && salt < 2800) return 12.33
      else if (salt >= 2800 && salt < 2900) return 12.34
      else if (salt >= 2900 && salt < 3000) return 12.34
      else if (salt >= 3000 && salt < 3100) return 12.35
      else if (salt >= 3100 && salt < 3200) return 12.36
      else if (salt >= 3200 && salt < 3300) return 12.36
      else if (salt >= 3300 && salt < 3400) return 12.37
      else if (salt >= 3400 && salt < 3500) return 12.37
      else if (salt >= 3500 && salt < 3600) return 12.38
      else if (salt >= 3600 && salt < 3700) return 12.39
      else if (salt >= 3700 && salt < 3800) return 12.39
      else if (salt >= 3800 && salt < 3900) return 12.4
      else if (salt >= 3900 && salt < 4500) return 12.4
      else if (salt >= 4500) return 12.41
    }
  }
})
