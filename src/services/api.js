import axios from "axios";

const API = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

API.interceptors.request.use((config) => {
  console.log("API request:", config.method?.toUpperCase(), config.url, config.data);
  return config;
});

API.interceptors.response.use(
  (response) => {
    console.log("API response:", response.status, response.data);
    return response;
  },
  (error) => {
    console.error("API error:", error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const getServers = async () => {
  const response = await API.get("/servers/");
  return response.data;
};

export const addServer = async (serverData) => {
  const response = await API.post("/servers/", serverData);
  return response.data;
};

export const deleteServer = async (id) => {
  const response = await API.delete(`/servers/${id}/`);
  return response.data;
};

export const updateServer = async (id, serverData) => {
  const response = await API.put(`/servers/${id}/`, serverData);
  return response.data;
};

