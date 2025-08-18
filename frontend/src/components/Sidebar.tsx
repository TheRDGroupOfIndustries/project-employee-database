import {
  CDBSidebar,
  CDBSidebarHeader,
  CDBSidebarMenuItem,
  CDBSidebarContent,
  CDBSidebarMenu,
  CDBSidebarFooter,
} from "cdbreact";
import { getUserFromToken } from "../utils/getUserFromToken";
import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const user = getUserFromToken();
  const [collapsed, setCollapsed] = useState(window.innerWidth < 900);
  const navigate = useNavigate();
  const location = useLocation();

  const toggleSidebar = () => setCollapsed(!collapsed);

  useEffect(() => {
    const handleResize = () => setCollapsed(window.innerWidth < 1000);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getLabel = (text: string) => (collapsed ? <span /> : text);
  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const renderMenuItems = () => {
    if (user?.role === "Admin") {
      return (
        <div>
          <Link
            to="/dashboard/admin-dashboard"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <CDBSidebarMenuItem
              icon="users"
              className={`cdb-custom-menu-item ${
                isActive("/dashboard/admin-dashboard") ? "active" : ""
              }`}
            >
              {getLabel("Dashboard")}
            </CDBSidebarMenuItem>
          </Link>
          <Link
            to="/dashboard/profile"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <CDBSidebarMenuItem
              icon="user"
              className={`cdb-custom-menu-item ${
                isActive("/dashboard/profile") ? "active" : ""
              }`}
            >
              {getLabel("Admin Profile")}
            </CDBSidebarMenuItem>
          </Link>
          <Link
            to="/dashboard/settings"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <CDBSidebarMenuItem
              icon="cog"
              className={`cdb-custom-menu-item ${
                isActive("/dashboard/settings") ? "active" : ""
              }`}
            >
              {getLabel("Settings")}
            </CDBSidebarMenuItem>
          </Link>
          <div onClick={handleLogout}>
            <CDBSidebarMenuItem
              icon="sign-out"
              className="cdb-custom-menu-item logout-red"
            >
              {getLabel("Logout")}
            </CDBSidebarMenuItem>
          </div>
        </div>
      );
    } else if (user?.role === "HR") {
      return (
        <div>
          <Link
            to="/dashboard/admin-dashboard"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <CDBSidebarMenuItem
              icon="users"
              className={`cdb-custom-menu-item ${
                isActive("/dashboard/admin-dashboard") ? "active" : ""
              }`}
            >
              {getLabel("Dashboard")}
            </CDBSidebarMenuItem>
          </Link>
          <Link
            to="/dashboard/profile"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <CDBSidebarMenuItem
              icon="user"
              className={`cdb-custom-menu-item ${
                isActive("/dashboard/profile") ? "active" : ""
              }`}
            >
              {getLabel("My Profile")}
            </CDBSidebarMenuItem>
          </Link>
          <div onClick={handleLogout}>
            <CDBSidebarMenuItem
              icon="sign-out"
              className="cdb-custom-menu-item logout-red"
            >
              {getLabel("Logout")}
            </CDBSidebarMenuItem>
          </div>
        </div>
      );
    } else {
      return (
        <div>
          <Link
            to="/dashboard/emp-dashboard"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <CDBSidebarMenuItem
              icon="dashboard"
              className={`cdb-custom-menu-item ${
                isActive("/dashboard/emp-dashboard") ? "active" : ""
              }`}
            >
              {getLabel("My Profile")}
            </CDBSidebarMenuItem>
          </Link>
          <Link
            to="/dashboard/profile"
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <CDBSidebarMenuItem
              icon="user"
              className={`cdb-custom-menu-item ${
                isActive("/dashboard/profile") ? "active" : ""
              }`}
            >
              {getLabel("My Profile")}
            </CDBSidebarMenuItem>
          </Link>
          <div onClick={handleLogout}>
            <CDBSidebarMenuItem
              icon="sign-out"
              className="cdb-custom-menu-item logout-red"
            >
              {getLabel("Logout")}
            </CDBSidebarMenuItem>
          </div>
        </div>
      );
    }
  };

  return (
    <CDBSidebar
  className={`cdb-custom-sidebar ${collapsed ? "sidebar-collapsed" : ""}`}
  textColor="#333"
  backgroundColor="#FAF9F6"
  style={{
    height: "100%",
    transition: "all 0.3s ease",
    width: collapsed ? "80px" : "250px", // was 70px before
  }}
>

     <CDBSidebarHeader className="cdb-custom-header">
  <div className="cdb-header-content">
    {!collapsed && (
      <span className="cdb-header-title">
        {user?.role === "Admin"
          ? "Admin Panel"
          : user?.role === "HR"
          ? "HR Panel"
          : "Employee Panel"}
      </span>
    )}
    <div
      onClick={toggleSidebar}
      style={{ cursor: "pointer", display: "flex", alignItems: "center" }}
    >
      <i className="fa fa-bars" />
    </div>
  </div>
</CDBSidebarHeader>


      <CDBSidebarContent>
        <CDBSidebarMenu>{renderMenuItems()}</CDBSidebarMenu>
      </CDBSidebarContent>

      <CDBSidebarFooter className="cdb-custom-footer">
        {!collapsed && <>RD Group ©️</>}
      </CDBSidebarFooter>
    </CDBSidebar>
  );
};

export default Sidebar;


// import {
//   CDBSidebar,
//   CDBSidebarHeader,
//   CDBSidebarMenuItem,
//   CDBSidebarContent,
//   CDBSidebarMenu,
//   CDBSidebarFooter,
// } from "cdbreact";
// import { getUserFromToken } from "../utils/getUserFromToken";
// import { useEffect, useState } from "react";
// import { Link, useNavigate } from "react-router-dom";

// const Sidebar = () => {
//   const user = getUserFromToken();
//   const [collapsed, setCollapsed] = useState(window.innerWidth < 900);

//   const toggleSidebar = () => {
//     setCollapsed(!collapsed);
//   };

//   useEffect(() => {
//     const handleResize = () => {
//       setCollapsed(window.innerWidth < 1000);
//     };

//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const getLabel = (text: string) => (collapsed ? null : text);

//   const navigate = useNavigate();

//   return (
//     <CDBSidebar
//       textColor="#333"
//       backgroundColor="#f4f4f4"
//       style={{
//         height: "100%",
//         transition: "all 0.3s ease",
//         width: collapsed ? "70px" : "250px",
//       }}
//     >
//       <CDBSidebarHeader
//         prefix={
//           <div onClick={toggleSidebar} style={{ cursor: "pointer" }}>
//             <i className="fa fa-bars" />
//             {!collapsed && <span style={{ marginLeft: "10px" }}></span>}
//           </div>
//         }
//       >
//         {!collapsed &&
//           (user?.role === "Admin"
//             ? "Admin Panel"
//             : user?.role === "HR"
//             ? "HR Panel"
//             : "Employee Panel")}
//       </CDBSidebarHeader>

//       <CDBSidebarContent>
//         <CDBSidebarMenu>
//           {(() => {
//             let menuItems;

//             if (user?.role === "Admin") {
//               menuItems = (
//                 <div>
//                   <Link
//                     to="/dashboard/admin-dashboard"
//                     style={{ textDecoration: "none", color: "inherit" }}
//                   >
//                     <CDBSidebarMenuItem icon="users">
//                       {getLabel("Dashboard")}
//                     </CDBSidebarMenuItem>
//                   </Link>
//                   <Link
//                     to="/dashboard/profile"
//                     style={{ textDecoration: "none", color: "inherit" }}
//                   >
//                     <CDBSidebarMenuItem icon="user">
//                       {getLabel("Admin Profile")}
//                     </CDBSidebarMenuItem>
//                   </Link>

//                   <Link
//                     to="/dashboard/settings"
//                     style={{ textDecoration: "none", color: "inherit" }}
//                   >
//                     <CDBSidebarMenuItem icon="cog">
//                       {getLabel("Settings")}
//                     </CDBSidebarMenuItem>
//                   </Link>

//                   <div
//                     onClick={() => {
//                       localStorage.removeItem("token");
//                       navigate("/");
//                     }}
//                   >
//                     <CDBSidebarMenuItem
//                       icon="sign-out"
//                       style={{ color: "red" }}
//                     >
//                       {getLabel("Logout")}
//                     </CDBSidebarMenuItem>
//                   </div>
//                 </div>
//               );
//             } else if (user?.role === "HR") {
//               menuItems = (
//                 <div>
//                   <Link
//                     to="/dashboard/admin-dashboard"
//                     style={{ textDecoration: "none", color: "inherit" }}
//                   >
//                     <CDBSidebarMenuItem icon="users">
//                       {getLabel("Dashboard")}
//                     </CDBSidebarMenuItem>
//                   </Link>
//                   <Link
//                     to="/dashboard/profile"
//                     style={{ textDecoration: "none", color: "inherit" }}
//                   >
//                     <CDBSidebarMenuItem icon="user">
//                       {getLabel("My Profile")}
//                     </CDBSidebarMenuItem>
//                   </Link>
//                   <div
//                     onClick={() => {
//                       localStorage.removeItem("token");
//                       navigate("/");
//                     }}
//                   >
//                     <CDBSidebarMenuItem
//                       icon="sign-out"
//                       style={{ color: "red" }}
//                     >
//                       {getLabel("Logout")}
//                     </CDBSidebarMenuItem>
//                   </div>
//                 </div>
//               );
//             } else {
//               menuItems = (
//                 <div>
//                   <Link
//                     to="/dashboard/emp-dashboard"
//                     style={{ textDecoration: "none", color: "inherit" }}
//                   >
//                     <CDBSidebarMenuItem icon="dashboard">
//                       {getLabel("My Profile")}
//                     </CDBSidebarMenuItem>
//                   </Link>
//                   <Link
//                     to="/dashboard/profile"
//                     style={{ textDecoration: "none", color: "inherit" }}
//                   >
//                     <CDBSidebarMenuItem icon="user">
//                       {getLabel("My Profile")}
//                     </CDBSidebarMenuItem>
//                   </Link>
//                   <div
//                     onClick={() => {
//                       localStorage.removeItem("token");
//                       navigate("/");
//                     }}
//                   >
//                     <CDBSidebarMenuItem
//                       icon="sign-out"
//                       style={{ color: "red" }}
//                     >
//                       {getLabel("Logout")}
//                     </CDBSidebarMenuItem>
//                   </div>
//                   {/* <Link
//                     to="/dashboard/attendance"
//                     style={{ textDecoration: "none", color: "inherit" }}
//                   >
//                     <CDBSidebarMenuItem icon="calendar">
//                       {getLabel("My Attendance")}
//                     </CDBSidebarMenuItem>
//                   </Link> */}
//                 </div>
//               );
//             }

//             return menuItems;
//           })()}
//         </CDBSidebarMenu>
//       </CDBSidebarContent>

//       <CDBSidebarFooter style={{ textAlign: "center" }}>
//         {!collapsed && <div style={{ padding: "20px 5px" }}>RD Group ©️</div>}
//       </CDBSidebarFooter>
//     </CDBSidebar>
//   );
// };

// export default Sidebar;
