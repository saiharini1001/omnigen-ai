import Sidebar from "../components/Sidebar";
import { Outlet } from "react-router-dom";
import { useState } from "react";
import { useTheme } from "../context/ThemeContext";

const MainLayout = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { darkMode } = useTheme();
  
  // Retrieve user data to pass to Sidebar
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      className={`h-screen w-screen flex overflow-hidden ${
        darkMode ? "bg-[#020817] text-white" : "bg-[#F8FAFC] text-slate-900"
      }`}
    >
      {/* Pass user prop to Sidebar for profile display */}
      <Sidebar 
        collapsed={collapsed} 
        setCollapsed={setCollapsed} 
        user={user} 
      />

      {/* Main content area */}
      <main className="flex-1 min-w-0 h-full flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 sm:p-8 lg:p-10">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default MainLayout;