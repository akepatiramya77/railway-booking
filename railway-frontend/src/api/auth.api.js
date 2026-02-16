import api from "./axios";

/**
 * LOGIN API
 */
export const loginApi = async (data) => {
  const payload = {
    username: data.username?.trim(),
    password: data.password,
  };

  return api.post("/auth/login", payload);
};

/**
 * REGISTER API
 */
export const registerApi = async (data) => {
  const payload = {
    username: data.username?.trim(),
    email: data.email?.trim(),
    password: data.password,
    role: data.role || "USER",
  };

  return api.post("/auth/register", payload);
};
