import http from "./https";
import { type EmployeeData } from "../components/AddEmployee";


export const getAllEmployees = (params?: Record<string, string>) => {
  return http.get("/employee", { params });
};


export const getEmployee = (id: string) => http.get(`/employee/${id}`);

export const createEmployee = (data: any) => {
    http.post("/employee/create", data)
}


export const updateEmployee = (name: string, email: string) => {
  return http.put("/employee/me", {
    fullName: name,
    email: email,
  });
}; 

export const updateProfileImage = (formData: FormData) => {
  return http.post("/employee/upload-profile", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const addEmployee = (emp: EmployeeData) => {
  return http.post("/employee/create", emp)
}

export const updateEmployeeById = (id: string, data: Partial<EmployeeData>) => {
  return http.put(`/employee/${id}`, data);
};
