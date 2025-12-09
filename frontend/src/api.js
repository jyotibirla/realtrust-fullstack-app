import axios from "axios";

const api = axios.create({
  baseURL: "https://realtrust-fullstack-app.onrender.com",
});

export default api;
