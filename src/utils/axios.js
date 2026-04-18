import axios from "axios";

const api = axios.create({
  baseURL: "https://www.testbackend.world-citi.com/api",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default api;
