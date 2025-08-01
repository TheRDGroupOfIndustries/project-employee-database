// src/controllers/organizationController.ts
import { Request, Response } from "express";
import Department from "../models/Department";
import Role from "../models/Role";

// ------------------- Department -------------------

export const createDepartment = async (req: Request, res: Response): Promise<void> => {
  const { name } = req.body;
  try {
    const exists = await Department.findOne({ name });
    if (exists) {
      res.status(409).json({ message: "Department already exists" });
      return;
    }
    const dept = new Department({ name });
    await dept.save();
    res.status(201).json({ message: "Department created", department: dept });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getDepartments = async (_req: Request, res: Response): Promise<void> => {
  try {
    const departments = await Department.find();
    res.status(200).json({ departments });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const updateDepartment = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { name } = req.body;
  try {
    const updated = await Department.findByIdAndUpdate(id, { name }, { new: true });
    if (!updated) {
      res.status(404).json({ message: "Department not found" });
      return;
    }
    res.status(200).json({ message: "Department updated", department: updated });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteDepartment = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deleted = await Department.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: "Department not found" });
      return;
    }
    res.status(200).json({ message: "Department deleted" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

// ------------------- Role -------------------

export const createRole = async (req: Request, res: Response): Promise<void> => {
  const { title } = req.body;
  try {
    const exists = await Role.findOne({ title });
    if (exists) {
      res.status(409).json({ message: "Role already exists" });
      return;
    }
    const role = new Role({ title });
    await role.save();
    res.status(201).json({ message: "Role created", role });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const getRoles = async (_req: Request, res: Response): Promise<void> => {
  try {
    const roles = await Role.find();
    res.status(200).json({ roles });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const updateRole = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  const { title } = req.body;
  try {
    const updated = await Role.findByIdAndUpdate(id, { title }, { new: true });
    if (!updated) {
      res.status(404).json({ message: "Role not found" });
      return;
    }
    res.status(200).json({ message: "Role updated", role: updated });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};

export const deleteRole = async (req: Request, res: Response): Promise<void> => {
  const { id } = req.params;
  try {
    const deleted = await Role.findByIdAndDelete(id);
    if (!deleted) {
      res.status(404).json({ message: "Role not found" });
      return;
    }
    res.status(200).json({ message: "Role deleted" });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
};
