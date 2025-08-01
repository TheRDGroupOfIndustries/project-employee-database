import DepartmentForm from "../components/DepartmentForm";
import RoleForm from "../components/RoleForm";
const AdminSettings = () => {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Admin Settings</h1>
      <div className=" grid md:grid-cols-2 gap-6">
        <div className="card border border-0 m-1">
          <RoleForm />
        </div>
        <div className="card border border-0 m-1">
          <DepartmentForm />
        </div>
      </div>

    </div>
  );
};

export default AdminSettings;
