import http from "./https";

export const loginUser = async (email: string, password: string) => {
  const response = await http.post("/auth/login", {
    email,
    password,
  });
  return response.data;
};

export const loginEmployee = async (empCode: string) => {
  const response = await http.post("/auth/login", {
    empCode,
  });
  return response.data;
};
