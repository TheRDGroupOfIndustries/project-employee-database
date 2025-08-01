import { Request, Response } from "express";
import bcrypt from "bcrypt";
import Employee from "../models/Employee";
import { generateToken } from "../utils/generateJwt";

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { empCode, email, password } = req.body;

    if (empCode && !email && !password) {
      const employee = await Employee.findOne({ empCode }).populate("role");

      if (!employee) {
        res.status(404).json({ message: "Employee not found" });
        return;
      }

      if ((employee.role as any).title !== "Employee") {
        res
          .status(403)
          .json({ message: "Use email/password to log in as HR/Admin" });
        return;
      }

      const token = generateToken({
        id: employee._id,
        empCode: employee.empCode,
        role: (employee.role as any).title,
        name: employee.fullName,
      });

      res.status(200).json({
        message: "Login successful",
        token,
        role: (employee.role as any).title,
        empCode: employee.empCode,
      });
      return;
    }

    // Case 2: Admin or HR logs in with email + password
    if (email && password) {
      const employee = await Employee.findOne({ email }).populate("role");

      if (!employee) {
        res.status(404).json({ message: "Employee not found" });
        return;
      }

      if (!employee.passwordHash) {
        res
          .status(403)
          .json({ message: "This employee cannot log in with password" });
        return;
      }

      const isMatch = await bcrypt.compare(password, employee.passwordHash);

      if (!isMatch) {
        res.status(401).json({ message: "Invalid credentials" });
        return;
      }

      const token = generateToken({
        id: employee._id,
        role: (employee.role as any).title,
        email: employee.email,
        name: employee.fullName,
      });

      res.status(200).json({
        message: "Login successful",
        token,
        role: (employee.role as any).title,
        email: employee.email,
      });
      return;
    }

    res.status(400).json({ message: "Invalid login request" });
  } catch (err: any) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};
