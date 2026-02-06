import axios from "axios";

/**
 * Shared Axios instance used across the app.
 * `baseURL` comes from NEXT_PUBLIC_API_BASE_URL so both client and server code
 * can build requests to the backend without repeating the URL everywhere.
 */
const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL,
  withCredentials: true,
});

export default api;
