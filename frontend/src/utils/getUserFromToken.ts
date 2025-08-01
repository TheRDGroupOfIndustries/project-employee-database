import { jwtDecode } from "jwt-decode";

export interface DecodedToken {
  id: string;
  email: string;
  role: "Admin" | "Employee" | "HR";
  name: string
}

export const getUserFromToken = (): DecodedToken | null => {
  const token = localStorage.getItem("token");
  if (!token) return null;

  try {
    return jwtDecode<DecodedToken>(token);
  } catch (err) {
    console.error("Invalid token", err);
    return null;
  }
};
