import axios from "axios";

const API = axios.create({
  baseURL: "https://logistics-operations-platform.onrender.com/api",
});

export default API;