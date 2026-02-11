import React from "react";
import Upload from "../components/Upload";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  return (
    <div>
      <button
        onClick={logout}
        className="absolute top-2 right-2 bg-red-600 text-white px-4 py-1 rounded z-20"
      >
        Logout
      </button>

      <Upload />
    </div>
  );
}

export default Dashboard;
