import React from "react";
import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";

const DashboardLayout = ({ }: { children: React.ReactNode }) => {
  return (
    <div style={{ display: "flex", height: "100vh", overflow: "hidden",backgroundColor:"#E8E4F3" }}>
      <Sidebar />
      <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
      <Outlet />
      </div> 
    </div>
  );
};

export default DashboardLayout;
