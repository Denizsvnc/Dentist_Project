import axios from "axios";

axios.defaults.baseURL = "http://localhost:4000/api/users";

export const login = async (username: string, password: string) => {
  const response = await axios.post("/login", { username, password });
  return response.data;
};

export const register = async (username: string, password: string) => {
  const response = await axios.post("/register", { username, password });
  return response.data;
};

export const fetchUserProfile = async () => {
  const response = await axios.get("/profile");
  return response.data;
};
