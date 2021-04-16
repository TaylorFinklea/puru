import Vue from "vue"
import VueRouter, { RouteConfig } from "vue-router"
import Home from "../views/Home.vue"
import store from "@/store/index"
import NotFound from "../views/NotFound.vue"
import NetworkIssue from "../views/NetworkIssue.vue"

Vue.use(VueRouter)

const routes: Array<RouteConfig> = [
  {
    path: "/",
    name: "home",
    component: Home,
    props: true,
    beforeEnter(routeTo, routeFrom, next) {
      store
        .dispatch("pool/fetchLastPoolReading")
        .then((lastPoolReading) => {
          if (!lastPoolReading) next({ name: "reading-create" })
          else {
            routeTo.params.lastPoolReading = lastPoolReading
            next()
          }
        })
        .catch((error) => {
          if (error.response && error.response.status == 404) {
            next({ name: "404", params: { resource: "home" } })
          } else {
            next({ name: "network-issue" })
          }
        })
    },
  },
  {
    path: "/dashboard",
    name: "dashboard",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "dashboard" */ "../views/Dashboard.vue"),
  },
  {
    path: "/newdashboard",
    name: "newdashboard",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "dashboard" */ "../views/DashboardNew.vue"),
  },
  {
    path: "/history",
    name: "history",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "history" */ "../views/History.vue"),
  },
  {
    path: "/reading/:objectId",
    name: "reading-show",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "reading-show" */ "../views/ReadingShow.vue"),
    props: true,
    beforeEnter(routeTo, routeFrom, next) {
      store
        .dispatch("pool/fetchReading", routeTo.params.objectId)
        .then((reading) => {
          routeTo.params.reading = reading
          next()
        })
        .catch((error) => {
          if (error.response && error.response.status == 404) {
            next({ name: "404", params: { resource: "reading" } })
          } else {
            next({ name: "network-issue" })
          }
        })
    },
  },
  {
    path: "/report/:objectId",
    name: "reading-report",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(
        /* webpackChunkName: "reading-report" */ "../views/ReadingReport.vue"
      ),
    props: true,
    beforeEnter(routeTo, routeFrom, next) {
      store
        .dispatch("pool/fetchReading", routeTo.params.objectId)
        .then((reading) => {
          routeTo.params.reading = reading
          next()
        })
        .catch((error) => {
          if (error.response && error.response.status == 404) {
            next({ name: "404", params: { resource: "reading" } })
          } else {
            next({ name: "network-issue" })
          }
        })
    },
  },
  {
    path: "/edit/:objectId",
    name: "reading-edit",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(
        /* webpackChunkName: "reading-edit" */ "../views/ReadingCreate.vue"
      ),
    props: { objectId: "", editMode: true },
    beforeEnter(routeTo, routeFrom, next) {
      store
        .dispatch("pool/fetchReading", routeTo.params.objectId)
        .then((reading) => {
          routeTo.params.reading = reading
          next()
        })
        .catch((error) => {
          if (error.response && error.response.status == 404) {
            next({ name: "404", params: { resource: "reading" } })
          } else {
            next({ name: "network-issue" })
          }
        })
    },
  },
  {
    path: "/create",
    name: "reading-create",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(
        /* webpackChunkName: "reading-create" */ "../views/ReadingCreate.vue"
      ),
    beforeEnter(routeTo, routeFrom, next) {
      store
        .dispatch("pool/fetchAllPools")
        .then((pools) => {
          if (pools.length === 0) next({ name: "pool-create" })
          else {
            next()
          }
        })
        .catch((error) => {
          if (error.response && error.response.status == 404) {
            next({ name: "404", params: { resource: "home" } })
          } else {
            next({ name: "network-issue" })
          }
        })
    },
  },
  {
    path: "/editPool/:objectId",
    name: "pool-edit",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "pool-edit" */ "../views/PoolCreate.vue"),
    props: { objectId: "", editMode: true },
    beforeEnter(routeTo, routeFrom, next) {
      store
        .dispatch("pool/fetchPool", routeTo.params.objectId)
        .then((pool) => {
          routeTo.params.pool = pool
          next()
        })
        .catch((error) => {
          if (error.response && error.response.status == 404) {
            next({ name: "404", params: { resource: "pool" } })
          } else {
            next({ name: "network-issue" })
          }
        })
    },
  },
  {
    path: "/createPool",
    name: "pool-create",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "pool-create" */ "../views/PoolCreate.vue"),
  },
  {
    path: "/pools",
    name: "pool-show",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "pool-show" */ "../views/PoolShow.vue"),
  },
  {
    path: "/calculator",
    name: "calculator",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(
        /* webpackChunkName: "pool-show" */ "../views/ManualCalculator.vue"
      ),
  },
  {
    path: "/admin",
    name: "admin",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "admin" */ "../views/Admin.vue"),
    beforeEnter(routeTo, routeFrom, next) {
      store.dispatch("user/isAdmin").then((isAdmin) => {
        if (isAdmin) {
          store.dispatch("user/fetchAllUsers").then(() => next())
        } else next("/")
      })
    },
  },
  {
    path: "/account",
    name: "account",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "account" */ "../views/Account.vue"),
  },
  {
    path: "/login",
    name: "login",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "login" */ "../views/Login.vue"),
  },
  {
    path: "/register",
    name: "register",
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () =>
      import(/* webpackChunkName: "register" */ "../views/Register.vue"),
  },
  {
    path: "/404",
    name: "404",
    component: NotFound,
    props: true,
  },
  {
    path: "/network-issue",
    name: "network-issue",
    component: NetworkIssue,
  },
  {
    path: "*",
    redirect: { name: "404", params: { resource: "page" } },
  },
]

const router = new VueRouter({
  mode: "history",
  base: process.env.BASE_URL,
  routes,
})

router.beforeEach((routeTo, routeFrom, next) => {
  store.dispatch("loading/startLoading")
  if (routeTo.name != "login") {
    if (routeTo.name != "register") {
      if (!localStorage.getItem("Parse/purucalc/currentUser")) {
        store.dispatch("loading/stopLoading")
        next({ name: "login" })
      } else next()
    } else {
      next()
    }
  } else {
    next()
  }
  //else next()
})

router.beforeResolve((routeTo, routeFrom, next) => {
  next()
})

router.afterEach(() => {
  store.dispatch("loading/stopLoading")
})

export default router
