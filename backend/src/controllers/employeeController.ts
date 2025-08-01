import { Request, Response } from "express";
import bcrypt from "bcrypt";
import Employee from "../models/Employee";
import { AuthenticatedRequest } from "../middlewares/authenticate";
import cloudinary from "../utils/cloudinary";
import fs from "fs";
import Role from "../models/Role";
import mongoose from "mongoose";
import Department from "../models/Department";
import { logAction } from "../utils/logAction";

export const createEmployee = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const {
      fullName,
      email,
      department,
      role,
      joiningDate,
      employmentType,
      status,
      isManagement,
      profileImage,
      password, // Only for HR/Admin
    } = req.body;

    if (
      !fullName ||
      !email ||
      !department ||
      !role ||
      !joiningDate ||
      !employmentType
    ) {
      res.status(400).json({ message: "Missing required fields" });
      return;
    }

    const empCode = `emp-rd-${email.split("@")[0]}`;

    const existing = await Employee.findOne({
      $or: [{ empCode }, { email }],
    });

    if (existing) {
      res.status(409).json({
        message: "Employee with same empCode or email already exists",
      });
      return;
    }

    let passwordHash: string | null = null;

    let roleDoc = null;
    if (role) {
      roleDoc = await Role.findById(role);
    }

    // Check if the fetched role's name is 'Admin' or 'HR'
    if (roleDoc && ["Admin", "HR"].includes(roleDoc.title)) {
      if (!password) {
        res.status(400).json({ message: "Password is required for Admin/HR" });
        return;
      }
      passwordHash = await bcrypt.hash(password, 10);
    }

    const newEmployee = new Employee({
      empCode,
      fullName,
      email,
      department,
      role,
      joiningDate,
      employmentType,
      status: status || "Active",
      isManagement: isManagement || false,
      profileImage: profileImage || null,
      passwordHash,
    });

    const saved = await newEmployee.save();
    res.status(201).json({ message: "Employee created", employee: saved });
  } catch (err: any) {
    console.error("Create Employee Error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

//get employeee
export const getAllEmployees = async (req: Request, res: Response) => {
  try {
    const {
      search,
      department,
      role,
      sortBy = "fullName",
      sortOrder = "asc",
      page = "1",
      limit = "10",
    } = req.query;

    const filter: any = {};

    // Exclude Admins
    // const adminRole = await Role.findOne({ title: "Admin" });
    // if (adminRole) {
    //   filter.role = { $ne: adminRole._id };
    // }

    // Search
    if (search) {
      const regex = new RegExp(search.toString(), "i");
      filter.$or = [{ fullName: regex }, { email: regex }, { empCode: regex }];
    }

    // Convert department name to ObjectId
    if (department) {
      const dept = await Department.findOne({ name: department.toString() });
      if (dept) filter.department = dept._id;
      else {
        res.status(400).json({ message: "Invalid department name" });
        return;
      }
    }

    // Convert role title to ObjectId
    if (role) {
      const roleDoc = await Role.findOne({ title: role.toString() });
      if (roleDoc) {
        if (!filter.role) filter.role = {};
        filter.role = { ...filter.role, $eq: roleDoc._id };
      } else {
        res.status(400).json({ message: "Invalid role title" });
        return;
      }
    }

    // Pagination & Sorting
    const pageNum = parseInt(page.toString());
    const limitNum = parseInt(limit.toString());
    const skip = (pageNum - 1) * limitNum;
    const sortDir = sortOrder === "desc" ? -1 : 1;

    const active = await Employee.countDocuments({ status: "Active" });
    const inactive = await Employee.countDocuments({ status: "Inactive" });

    const total = await Employee.countDocuments(filter);
    const employees = await Employee.find(filter)
      .populate("department", "name")
      .populate("role", "title")
      .sort({ [sortBy.toString()]: sortDir })
      .skip(skip)
      .limit(limitNum);

    res.status(200).json({
      total,
      active,
      inactive,
      currentPage: pageNum,
      totalPages: Math.ceil(total / limitNum),
      data: employees,
    });
  } catch (err: any) {
    console.error("Fetch employees error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Edit employee details by HR and ADmin
export const updateEmployee = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;
    const emp = await Employee.findById(id).populate("role");
    if (!emp) {
      res.status(404).json({ message: "Employee not found" });
      return;
    }

    const requester = await Employee.findById((req as any).user?.id).populate(
      "role"
    );
    const targetRole = (emp.role as any)?.title;
    const requesterRole = (requester?.role as any)?.title;

    if (
      requesterRole === "HR" &&
      (targetRole === "Admin" || targetRole === "HR")
    ) {
      res.status(403).json({ message: "HR can only update Employees" });
      return;
    }

    const {
      fullName,
      email,
      department,
      role,
      joiningDate,
      employmentType,
      status,
      isManagement,
      profileImage,
    } = req.body;

    if (email && email !== emp.email) {
      const emailUsed = await Employee.findOne({ email });
      if (emailUsed) {
        res.status(409).json({ message: "Email already in use" });
        return;
      }
    }

    emp.fullName = fullName ?? emp.fullName;
    emp.email = email ?? emp.email;
    emp.department = department ?? emp.department;
    emp.role = role ?? emp.role;
    emp.joiningDate = joiningDate ?? emp.joiningDate;
    emp.employmentType = employmentType ?? emp.employmentType;
    emp.status = status ?? emp.status;
    emp.isManagement = isManagement ?? emp.isManagement;
    emp.profileImage = profileImage ?? emp.profileImage;

    const updated = await emp.save();
    await logAction({
      userId: (req as any).user?.id,
      action: "Update Employee",
      targetId: (emp._id as mongoose.Types.ObjectId).toString(),
      targetModel: "Employee",
      changes: req.body,
    });
    res.status(200).json({ message: "Employee updated", employee: updated });
  } catch (err: any) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

//delete employee
export const deleteEmployee = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    const { id } = req.params;

    const emp = await Employee.findById(id).populate("role");
    if (!emp) {
      res.status(404).json({ message: "Employee not found" });
      return;
    }

    // Get the requester
    const requester = await Employee.findById(req.user?.id).populate("role");
    if (!requester) {
      res.status(401).json({ message: "Unauthorized user" });
      return;
    }

    const targetRole = (emp.role as any).title;
    const requesterRole = (requester.role as any).title;

    if (
      requesterRole === "HR" &&
      (targetRole === "Admin" || targetRole === "HR")
    ) {
      res.status(403).json({
        message: "HR can only delete Employees",
      });
      return;
    }

    await emp.deleteOne();
    res.status(200).json({ message: "Employee deleted" });
  } catch (err: any) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// Update employee by themselves
export const updateOwnProfile = async (
  req: AuthenticatedRequest,
  res: Response
) => {
  try {
    const userId = req.user?.id;
    if (!userId) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }

    const emp = await Employee.findById(userId);
    if (!emp) {
      res.status(404).json({ message: "Employee not found" });
      return;
    }

    const { fullName, email, profileImage, status } = req.body;

    if (email && email !== emp.email) {
      const exists = await Employee.findOne({ email });
      if (exists) {
        res.status(409).json({ message: "Email already in use" });
        return;
      }
    }

    emp.fullName = fullName ?? emp.fullName;
    emp.email = email ?? emp.email;
    emp.profileImage = profileImage ?? emp.profileImage;
    emp.status = status ?? emp.status;

    const updated = await emp.save();
    await logAction({
      userId: (req as any).user?.id,
      action: "Delete Employee",
      targetId: (emp._id as mongoose.Types.ObjectId).toString(),
      targetModel: "Employee",
    });

    res.status(200).json({ message: "Profile updated", employee: updated });
  } catch (err: any) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// update profile
export const uploadProfileImage = async (
  req: AuthenticatedRequest,
  res: Response
): Promise<void> => {
  try {
    if (!req.file) {
      res.status(400).json({ message: "No file uploaded" });
      return;
    }

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(req.file.path, {
      folder: "employee-profiles",
    });

    // Delete local file
    fs.unlinkSync(req.file.path);

    // Update employee's profileImage URL
    const emp = await Employee.findById((req as any).user?.id);
    if (!emp) {
      res.status(404).json({ message: "Employee not found" });
      return;
    }

    emp.profileImage = result.secure_url;
    await emp.save();
    await logAction({
      userId: (req as any).user?.id,
      action: "Upload Profile Image",
      targetId: (emp._id as mongoose.Types.ObjectId).toString(),
      targetModel: "Employee",
      changes: { profileImage: result.secure_url },
    });

    res.status(200).json({
      message: "Profile image uploaded successfully",
      profileImage: result.secure_url,
    });
  } catch (err: any) {
    res.status(500).json({ message: "Upload failed", error: err.message });
  }
};

export const getAnEmployee = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const userId = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      res.status(400).json({ message: "Invalid user ID format" });
      return;
    }

    const user = await Employee.findById(userId)
      .populate("department", "name")
      .populate("role", "title");

    if (!user) {
      res.status(404).json({ message: "User not found" });
      return;
    }

    res.status(200).json({ message: "User found", user });
  } catch (err) {
    console.error("Error fetching user:", err);
    res
      .status(500)
      .json({ message: "Server Error", error: (err as Error).message });
  }
};

// Employee docss

export const uploadEmployeeDocuments = async (
  req: Request,
  res: Response
): Promise<void> => {
  try {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };

    const resume = files?.resume?.[0];
    const aadhar = files?.aadhar?.[0];

    let resumeLocalPath: string | undefined = resume?.path;
    let aadharLocalPath: string | undefined = aadhar?.path;

    if (!resume || !aadhar) {
      res
        .status(400)
        .json({ message: "Both resume and aadhar documents are required." });
      return;
    }

    const getFileExtension = (filename: string): string => {
      return filename.split(".").pop() || "";
    };

    const uploadToCloudinary = (
      file: Express.Multer.File,
      employeeCode: string,
      docType: string
    ): Promise<any> => {
      const fileExtension = getFileExtension(file.originalname);
      const publicId = `employee_documents/${employeeCode}/${docType}_${Date.now()}.${fileExtension}`;

      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "raw",
            folder: `employee_documents/${employeeCode}`,
            public_id: publicId,
            format: fileExtension,
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          }
        );
        stream.end(file.buffer);
      });
    };

    const userId = (req as any).user?.id;

    if (!userId) {
      res.status(401).json({ message: "Unauthorized: user ID missing" });
      return;
    }

    const employee = await Employee.findById(userId);
    if (!employee) {
      res.status(404).json({ message: "Employee not found." });
      return;
    }

    const resumeUpload: any = await uploadToCloudinary(
      resume,
      employee.empCode,
      "resume"
    );
    const aadharUpload: any = await uploadToCloudinary(
      aadhar,
      employee.empCode,
      "aadhar"
    );

    const updatedEmployee = await Employee.findByIdAndUpdate(
      userId,
      {
        resumePdf: resumeUpload.secure_url,
        aadhaarPdf: aadharUpload.secure_url,
      },
      { new: true }
    );

    if (!updatedEmployee) {
      res
        .status(404)
        .json({ message: "Employee not found after update attempt." });
      return;
    }

    res.status(200).json({
      message: "Documents uploaded and updated successfully.",
      resumeUrl: resumeUpload.secure_url,
      aadharUrl: aadharUpload.secure_url,
    });
  } catch (error: any) {
    console.error("Error uploading documents:", error);
    res
      .status(500)
      .json({ message: "Failed to upload documents.", error: error.message });
  }
};
