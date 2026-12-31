
import axios from "axios";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

api.interceptors.request.use(async (config) => {
  try {
    const response = await fetch(`${API_URL}/auth/token`, {
      credentials: "include",
    });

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
