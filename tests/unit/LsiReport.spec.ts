import Home from "@/views/Home.vue"
// suppressing ts errors for now until vue 3
//@ts-nocheck

// Libraries
import Vue from "vue"
import Vuetify from "vuetify"
import Vuex from "vuex"
import Vuelidate from "vuelidate"
import moment from "moment"
import "@testing-library/jest-dom"

// Components
import LsiReport from "@/components/LsiReport.vue"

// Utilities
import { mount, createLocalVue } from "@vue/test-utils"

const localVue = createLocalVue()
localVue.use(Vuex)
localVue.use(Vuelidate)

describe("LsiReport", () => {
  let vuetify
  let store

  beforeEach(() => {
    vuetify = new Vuetify()
    store = new Vuex.Store({
      state: {},
    })
  })

  it("should show card if not editmode", async () => {
    const wrapper = mount(LsiReport, {
      localVue,
      vuetify,
      store,
      propsData: {
        value: 0,
      },
    })

    await wrapper.vm.$nextTick()
    const newcard = wrapper.find('[data-testid="card-lsi"]')
    //const cardlsitext01 = wrapper.find('[data-testid="card-lsi-text01"]')
    const cardlsitext01 = wrapper.find("card-lsi-text01")
    expect(newcard.isVisible()).toBe(true)
    expect(newcard).toHaveStyle("green")
    //expect(true).toBe(true)
  })
})
