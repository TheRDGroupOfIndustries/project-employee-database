import express from "express";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import connectDb from "./config/db";
import employeeRoutes from "./routes/employeeRoutes";
import authRoutes from "./routes/authRoutes";
import Employee from "./models/Employee";
import Role from "./models/Role";
import Department from "./models/Department";
import cors from "cors";
import masterRoutes from "./routes/masterRoute"
import bulkRoutes from "./routes/bulkRoutes"

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
  cors({
    origin: "http://localhost:5173", 
    credentials: true, 
  })
);
app.use("/uploads", express.static("uploads"));

// created routes
app.use("/employee", employeeRoutes);
app.use("/auth", authRoutes);
app.use("/master", masterRoutes)
app.use("/bulk", bulkRoutes)

const createDefaultAdmin = async () => {
  const email = process.env.ADMIN_EMAIL!;
  const password = process.env.ADMIN_PASSWORD!;

  const roleDoc = await Role.findOne({ title: "Admin" });
  const deptDoc = await Department.findOne({ name: "HR" });

  if (!roleDoc || !deptDoc) {
    console.log("❌ Role or Department not found in the DB");
    return;
  }
  console.log(deptDoc._id);
  console.log(roleDoc._id);

  const existingAdmin = await Employee.findOne({ email, role: roleDoc._id });
  if (existingAdmin) {
    console.log("✅ Admin already exists");
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const admin = new Employee({
    empCode: "ADMIN001",
    email,
    fullName: "Super Admin",
    department: deptDoc._id,
    role: roleDoc._id,
    joiningDate: new Date(),
    employmentType: "Full-time",
    passwordHash,
  });

  await admin.save();
  console.log(`✅ Admin created: ${email} / ${password}`);
};

const runServer = async () => {
  const isConnected = await connectDb();

  if (isConnected) {
    createDefaultAdmin();
    app.listen(port, () => {
      console.log(`Server running on port http://localhost:${port}`);
    });
    return;
  }
  console.log("DB connection error");
};
runServer();
