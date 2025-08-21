import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001/api/financa", // Adjust the base URL as needed
});

export default api;
