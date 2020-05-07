import Parse, { Query } from "parse";

export default {
  async addToPoolHistory(poolReading: object) {
    // Switch this out for the ability to select a pool
    const Pool = Parse.Object.extend("Pool");
    const pointerToPool = new Pool();
    pointerToPool.id = "eZBH67r7iZ";

    const PoolHistory = Parse.Object.extend("PoolHistory");
    const poolHistory = new PoolHistory();
    poolHistory.set("date", poolReading.date);
    // this is a hard coded pool for now
    poolHistory.set("pool", pointerToPool);
    poolHistory.set("values", poolReading.values);
    await poolHistory.save();
  },
  async getLastPoolReading() {
    const PoolHistory = Parse.Object.extend("PoolHistory");
    const query = new Parse.Query(PoolHistory);
    query.ascending("date");
    const results = await query.first();
    return results;
  }
};
