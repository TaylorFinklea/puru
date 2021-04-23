// suppressing ts errors for now until vue 3
//@ts-nocheck
import Parse from "parse"

export default {
  //
  // READING
  //
  async addToPoolHistory(poolReading: object) {
    const Pool = Parse.Object.extend("Pool")
    const pointerToPool = new Pool()
    pointerToPool.id = poolReading.pool.objectId

    const PoolHistory = Parse.Object.extend("PoolHistory")
    const poolHistory = new PoolHistory()
    poolHistory.set("date", poolReading.date)
    poolHistory.set("pool", pointerToPool)
    poolHistory.set("temperature", poolReading.temperature)
    poolHistory.set("lsi", poolReading.lsi)
    poolHistory.set("values", poolReading.values)
    poolHistory.set("notes", poolReading.notes)

    const acl = new Parse.ACL()
    acl.setRoleReadAccess("admin", true)
    acl.setRoleWriteAccess("admin", true)
    acl.setReadAccess(Parse.User.current().id, true)
    acl.setWriteAccess(Parse.User.current().id, true)
    poolHistory.setACL(acl)

    await poolHistory.save()
  },
  async updateReading(poolReading: object) {
    const Pool = Parse.Object.extend("Pool")
    const pointerToPool = new Pool()
    pointerToPool.id = poolReading.pool.objectId

    const PoolHistory = Parse.Object.extend("PoolHistory")
    const poolHistory = new PoolHistory()
    poolHistory.set("objectId", poolReading.objectId)
    poolHistory.set("date", poolReading.date)
    poolHistory.set("pool", pointerToPool)
    poolHistory.set("temperature", poolReading.temperature)
    poolHistory.set("lsi", poolReading.lsi)
    poolHistory.set("values", poolReading.values)
    poolHistory.set("notes", poolReading.notes)

    const acl = new Parse.ACL()
    acl.setRoleReadAccess("admin", true)
    acl.setRoleWriteAccess("admin", true)
    acl.setReadAccess(Parse.User.current().id, true)
    acl.setWriteAccess(Parse.User.current().id, true)
    poolHistory.setACL(acl)
    await poolHistory.save()
  },
  async deleteReading(poolReading: object) {
    // Switch this out for the ability to select a pool
    const PoolHistory = Parse.Object.extend("PoolHistory")
    const poolHistory = new PoolHistory()
    poolHistory.set("objectId", poolReading.objectId)
    await poolHistory.destroy()
  },
  async getLastPoolReading(poolId: string) {
    const PoolHistory = Parse.Object.extend("PoolHistory")
    const query = new Parse.Query(PoolHistory)

    const Pool = Parse.Object.extend("Pool")
    const pointerToPool = new Pool()
    pointerToPool.id = poolId

    query.equalTo("pool", pointerToPool)
    query.descending("date")
    return await query.first()
  },
  async getPoolHistoryPaginate(page: number, perPage: number, poolId: string) {
    const PoolHistory = Parse.Object.extend("PoolHistory")
    const query = new Parse.Query(PoolHistory)

    const Pool = Parse.Object.extend("Pool")
    const pointerToPool = new Pool()
    pointerToPool.id = poolId

    query.equalTo("pool", pointerToPool)
    query.limit(perPage)
    query.descending("date")
    query.skip(page * perPage)
    query.withCount()
    return await query.find()
  },
  async getPoolHistory(poolId: string) {
    const PoolHistory = Parse.Object.extend("PoolHistory")
    const query = new Parse.Query(PoolHistory)

    const Pool = Parse.Object.extend("Pool")
    const pointerToPool = new Pool()
    pointerToPool.id = poolId

    query.equalTo("pool", pointerToPool)
    query.ascending("date")
    //query.withCount()
    return await query.find()
  },
  async getReading(objectId: string) {
    const PoolHistory = Parse.Object.extend("PoolHistory")
    const query = new Parse.Query(PoolHistory)
    query.equalTo("objectId", objectId)
    return await query.first()
  },

  //
  // POOL
  //
  async addPool(pool: object) {
    // Switch this out for the ability to select a pool
    const Pool = Parse.Object.extend("Pool")
    const newPool = new Pool()
    newPool.set("name", pool.name)
    newPool.set("gallons", pool.gallons)
    newPool.set("inGround", pool.inGround)
    newPool.set("outdoors", pool.outdoors)
    newPool.set("finish", pool.finish)
    newPool.set("lights", pool.lights)
    newPool.set("heater", pool.heater)
    newPool.set("spa", pool.spa)
    newPool.set("pump", pool.pump)
    newPool.set("pumpFeatures", pool.pumpFeatures)
    newPool.set("chlorinator", pool.chlorinator)
    newPool.set("chlorinatorFeatures", pool.chlorinatorFeatures)
    newPool.set("acidInjector", pool.acidInjector)
    newPool.set("poolRX`", pool.poolRX)

    const acl = new Parse.ACL()
    acl.setRoleReadAccess("admin", true)
    acl.setRoleWriteAccess("admin", true)
    acl.setReadAccess(Parse.User.current().id, true)
    acl.setWriteAccess(Parse.User.current().id, true)
    newPool.setACL(acl)

    await newPool.save()
  },
  async updatePool(pool: object) {
    const Pool = Parse.Object.extend("Pool")
    const newPool = new Pool()
    newPool.set("objectId", pool.objectId)
    newPool.set("name", pool.name)
    newPool.set("gallons", pool.gallons)
    newPool.set("inGround", pool.inGround)
    newPool.set("outdoors", pool.outdoors)
    newPool.set("finish", pool.finish)
    newPool.set("lights", pool.lights)
    newPool.set("heater", pool.heater)
    newPool.set("spa", pool.spa)
    newPool.set("pump", pool.pump)
    newPool.set("pumpFeatures", pool.pumpFeatures)
    newPool.set("chlorinator", pool.chlorinator)
    newPool.set("chlorinatorFeatures", pool.chlorinatorFeatures)
    newPool.set("acidInjector", pool.acidInjector)
    newPool.set("poolRX`", pool.poolRX)

    const acl = new Parse.ACL()
    acl.setRoleReadAccess("admin", true)
    acl.setRoleWriteAccess("admin", true)
    acl.setReadAccess(Parse.User.current().id, true)
    acl.setWriteAccess(Parse.User.current().id, true)
    newPool.setACL(acl)

    await newPool.save()
  },
  async deletePool(objectId: string) {
    // Switch this out for the ability to select a pool
    const Pool = Parse.Object.extend("Pool")
    const pool = new Pool()
    pool.set("objectId", objectId)
    await pool.destroy()
  },
  async getPool(objectId: string) {
    const Pool = Parse.Object.extend("Pool")
    const query = new Parse.Query(Pool)
    query.equalTo("objectId", objectId)
    return await query.first()
  },
  async getAllPools() {
    const Pool = Parse.Object.extend("Pool")
    const query = new Parse.Query(Pool)
    return await query.find()
  },
  async getFirstPool() {
    const Pool = Parse.Object.extend("Pool")
    const query = new Parse.Query(Pool)
    return await query.first()
  },
  //
  // USER
  //
  async loginUser(username: string, password: string) {
    const user = await Parse.User.logIn(username, password)
    return user
  },
  async logoutUser() {
    await Parse.User.logOut()
  },
  async registerUser(username: string, password: string) {
    const user = new Parse.User()
    user.set("username", username)
    user.set("password", password)
    const newUser = await user.signUp()

    const acl = new Parse.ACL()
    acl.setRoleReadAccess("admin", true)
    acl.setRoleWriteAccess("admin", true)
    acl.setReadAccess(newUser.id, true)
    acl.setWriteAccess(newUser.id, true)

    const UserData = Parse.Object.extend("UserData")
    const userData = new UserData()
    userData.set("firstName", "")
    userData.set("lastName", "")
    userData.setACL(acl)
    const ud = await userData.save()

    const UserPrivs = Parse.Object.extend("UserPrivs")
    const userPrivs = new UserPrivs()
    userPrivs.set("isAdmin", false)
    userPrivs.set("isDisabled", false)
    userPrivs.setACL(acl)
    const up = await userPrivs.save()

    const UserSettings = Parse.Object.extend("UserSettings")
    const userSettings = new UserSettings()
    userSettings.set("darkTheme", false)
    userSettings.set("imperialUnits", true)
    userSettings.setACL(acl)
    const us = await userSettings.save()

    newUser.set("Data", ud)
    newUser.set("Privs", up)
    newUser.set("Settings", us)

    try {
      await user.save()
      return await Parse.User.logIn(username, password)
    } catch (error) {
      console.error(error)
      return error
    }
  },
  async updateUser(userObject) {
    const UserData = Parse.Object.extend("UserData")
    const userData = new UserData()
    userData.set("objectId", userObject.Data.objectId)
    userData.set("firstName", userObject.Data.firstName)
    userData.set("lastName", userObject.Data.lastName)
    await userData.save()

    const UserSettings = Parse.Object.extend("UserSettings")
    const userSettings = new UserSettings()
    userSettings.set("objectId", userObject.Settings.objectId)
    userSettings.set("darkTheme", userObject.Settings.darkTheme)
    userSettings.set("imperialUnits", userObject.Settings.imperialUnits)
    await userSettings.save()

    const user = new Parse.User()
    user.set("id", userObject.objectId)
    user.set("email", userObject.email)

    return await user.save()
  },
  async updateUsername(userObject) {
    const user = new Parse.User()
    user.set("id", userObject.objectId)
    user.set("username", userObject.username)

    return await user.save()
  },
  async updatePassword(userObject) {
    const user = new Parse.User()
    user.set("id", userObject.objectId)
    user.set("password", userObject.password)

    return await user.save()
  },
  async updateAnotherUser(userObject) {
    const UserData = Parse.Object.extend("UserData")
    const userData = new UserData()
    userData.set("objectId", userObject.Data.objectId)
    userData.set("firstName", userObject.Data.firstName)
    userData.set("lastName", userObject.Data.lastName)
    await userData.save()

    const UserPrivs = Parse.Object.extend("UserPrivs")
    const userPrivs = new UserPrivs()
    userPrivs.set("objectId", userObject.Privs.objectId)
    //userPrivs.set("isAdmin", userObject.isAdmin)
    userPrivs.set("isDisabled", userObject.Privs.isDisabled)
    await userPrivs.save()

    const UserSettings = Parse.Object.extend("UserSettings")
    const userSettings = new UserSettings()
    userSettings.set("objectId", userObject.Settings.objectId)
    userSettings.set("darkTheme", userObject.Settings.darkTheme)
    userSettings.set("imperialUnits", userObject.Settings.imperialUnits)
    await userSettings.save()
  },
  async updateAdmin(userObject) {
    const UserPrivs = Parse.Object.extend("UserPrivs")
    const userPrivs = new UserPrivs()
    userPrivs.set("objectId", userObject.Privs.objectId)
    userPrivs.set("isAdmin", userObject.Privs.isAdmin)
    await userPrivs.save()

    const query = new Parse.Query(Parse.User)
    query.equalTo("objectId", userObject.objectId)
    const user = await query.first()

    const roleQuery = new Parse.Query(Parse.Role)
    roleQuery.equalTo("name", "admin")
    await roleQuery.first().then((role) => {
      if (!userObject.Privs.isAdmin) role?.getUsers().remove(user)
      else role?.getUsers().add(user)
      role.save()
    })
  },
  async updateDisabled(userObject) {
    const UserPrivs = Parse.Object.extend("UserPrivs")
    const userPrivs = new UserPrivs()
    userPrivs.set("objectId", userObject.Privs.objectId)
    userPrivs.set("isDisabled", userObject.Privs.isDisabled)
    await userPrivs.save()
  },
  async resetPassword(userObject) {
    const query = new Parse.Query(Parse.User)
    query.equalTo("id", userObject.objectId)
    const user = query.first()

    user.set("password", userObject.password)

    return await user.save()
  },
  async resetUsername(userObject) {
    const query = new Parse.Query(Parse.User)
    query.equalTo("id", userObject.objectId)
    const user = query.first()

    user.set("username", userObject.username)

    return await user.save()
  },
  async getUserData(objectId) {
    const UserData = Parse.Object.extend("UserData")
    const query = new Parse.Query(UserData)
    query.equalTo("objectId", objectId)
    return await query.first()
  },
  async getUserPrivs(objectId) {
    const UserPrivs = Parse.Object.extend("UserPrivs")
    const query = new Parse.Query(UserPrivs)
    query.equalTo("objectId", objectId)
    return await query.first()
  },
  async getUserSettings(objectId) {
    const UserSettings = Parse.Object.extend("UserSettings")
    const query = new Parse.Query(UserSettings)
    query.equalTo("objectId", objectId)
    return await query.first()
  },
  async getAllUsers() {
    const query = new Parse.Query(Parse.User)
    return await query.find()
  },
}
