import DepartmentForm from "../components/DepartmentForm";
import RoleForm from "../components/RoleForm";
const AdminSettings = () => {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4 m-2">Admin Settings</h1>
      <div className=" grid md:grid-cols-2 gap-6 my-6">
        <div
          className="card rounded-4 m-2 overflow-hidden border bg-white shadow-sm"
        >
          <RoleForm />
        </div>

        <div className="card rounded-4 m-2 overflow-hidden border bg-white shadow-sm">
          <DepartmentForm />
        </div>
      </div>
    </div>
  );
};

export default AdminSettings;
