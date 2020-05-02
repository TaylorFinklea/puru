import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: false,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json"
  },
  timeout: 10000
});

export default {
  getUser(id: number) {
    return apiClient.get("/users/" + id);
  },
  getPoolHistory(perPage: number, page: number) {
    return apiClient.get(
      "/poolHistory?_sort=date&_order=desc&_limit=" + perPage + "&_page=" + page
    );
  },
  getLastPoolReading() {
    return apiClient.get("/poolHistory?_sort=date&_order=desc&_start=0&_end=1");
  },
  getLastPoolId() {
    return apiClient.get("/poolHistory?_sort=id&_order=desc&_start=0&_end=1");
  },
  postPoolReading(poolReading: object) {
    return apiClient.post("/poolHistory", poolReading);
  },
  deletePoolReading(id: number) {
    return apiClient.delete("/poolHistory/" + id);
  }
};
