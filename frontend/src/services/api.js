import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5258/api", // Change port if backend runs elsewhere
});

export default api; 