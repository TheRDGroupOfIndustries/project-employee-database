import { Request, Response } from "express";
import csv from "csvtojson";
import fs from "fs";
import Employee from "../models/Employee";
import Department from "../models/Department";
import Role from "../models/Role";
import { Parser } from "json2csv";

export const importEmployees = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    if (!req.file || !req.file.path) {
      res.status(400).json({ message: "CSV file is missing" });
      return;
    }

    const filePath = req.file.path;
    const results = await csv().fromFile(filePath);

    let insertedCount = 0;
    let skippedCount = 0;
    const skippedRows: string[] = [];

    for (const [index, emp] of results.entries()) {
      const {
        fullName,
        empCode,
        email,
        department,
        role,
        joiningDate,
        employmentType,
        status,
        isManagement,
      } = emp;

      const rowNum = index + 1;

      // Validate required fields
      if (
        !fullName ||
        !empCode ||
        !email ||
        !department ||
        !role ||
        !joiningDate
      ) {
        skippedRows.push(`Row ${rowNum}: Missing required fields.`);
        skippedCount++;
        continue;
      }

      const existing = await Employee.findOne({ email });
      if (existing) {
        skippedRows.push(`Row ${rowNum}: Duplicate email (${email}).`);
        skippedCount++;
        continue;
      }

      const dept = await Department.findOne({ name: department.trim() });
      const roleDoc = await Role.findOne({ title: role.trim() });

      if (!dept || !roleDoc) {
        skippedRows.push(
          `Row ${rowNum}: Invalid department (${department}) or role (${role}).`
        );
        skippedCount++;
        continue;
      }

      const parsedDate = new Date(joiningDate);
      if (isNaN(parsedDate.getTime())) {
        skippedRows.push(
          `Row ${rowNum}: Invalid joining date (${joiningDate}).`
        );
        skippedCount++;
        continue;
      }

      const newEmp = new Employee({
        fullName,
        empCode,
        email,
        department: dept._id,
        role: roleDoc._id,
        joiningDate: parsedDate,
        employmentType: employmentType || "Full-time",
        status: status || "Active",
        isManagement: isManagement?.toLowerCase?.() === "true",
      });

      await newEmp.save();
      insertedCount++;
    }

    fs.unlinkSync(filePath); // cleanup

    res.status(200).json({
      message: `Imported ${insertedCount} employees. Skipped ${skippedCount}.`,
      skipped: skippedRows,
    });
  } catch (err: any) {
    console.error("❌ Import error:", err.message);
    res.status(500).json({ message: "Import error", error: err.message });
  }
};

export const exportEmployees = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const employees = await Employee.find()
      .populate("department", "name")
      .populate("role", "title")
      .lean();

    const formatted = employees.map((emp: any) => ({
      fullName: emp.fullName,
      email: emp.email,
      empCode: emp.empCode,
      department: emp.department?.name || "Unknown",
      role: emp.role?.title || "Unknown",
      joiningDate: new Date(emp.joiningDate).toISOString().split("T")[0],
      employmentType: emp.employmentType || "Full-time",
      status: emp.status || "Active",
      isManagement: emp.isManagement ? "true" : "false",
    }));

    const parser = new Parser();
    const csvData = parser.parse(formatted);

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=employees.csv");
    res.status(200).end(csvData);
  } catch (err: any) {
    console.error("❌ Export error:", err.message);
    res.status(500).json({ message: "Export failed", error: err.message });
  }
};
