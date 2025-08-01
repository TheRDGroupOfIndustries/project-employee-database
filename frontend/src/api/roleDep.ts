import http from "./https";

export const getRoles = () => {
  return http.get("/maser/role"); 
};

export const getDepartments = () => {
  return http.get("/maser/department"); 
};