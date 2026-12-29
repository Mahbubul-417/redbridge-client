import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: true,
});

api.interceptors.request.use(async (config) => {
  try {
    const response = await fetch(
      "http://localhost:5000/api/auth/token",
      {
        credentials: "include",
      }
    );

    if (response.ok) {
      const data = await response.json();

      if (data.token) {
        config.headers.Authorization = `Bearer ${data.token}`;
      }
    }
  } catch {
    // Continue with the request.
  }

  return config;
});

export default api;