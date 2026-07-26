import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  FaHome,
  FaUsers,
  FaFolderOpen,
  FaTasks,
  FaColumns,
  FaSignOutAlt,
  FaUserCircle,
} from "react-icons/fa";

import COLORS from "../styles/colors";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <FaHome />,
    },
    {
      name: "Teams",
      path: "/teams",
      icon: <FaUsers />,
    },
    {
      name: "Projects",
      path: "/projects",
      icon: <FaFolderOpen />,
    },
    {
      name: "Tasks",
      path: "/tasks",
      icon: <FaTasks />,
    },
    {
      name: "Kanban",
      path: "/kanban",
      icon: <FaColumns />,
    },
    {
      name: "Profile",
      path: "/profile",
      icon: <FaUserCircle />,
    },
  ];

  return (
    <div
      style={{
        width: "270px",
        minHeight: "100vh",
        background: COLORS.sidebar,
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <h1
          style={{
            textAlign: "center",
            padding: "28px 0",
            fontSize: "30px",
            fontWeight: "700",
            borderBottom: "1px solid rgba(255,255,255,.08)",
          }}
        >
          Sprintly
        </h1>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            padding: "22px",
            borderBottom: "1px solid rgba(255,255,255,.08)",
          }}
        >
          <FaUserCircle size={42} color="#60a5fa" />

          <div>
            <div
              style={{
                fontWeight: "600",
              }}
            >
              {user?.name || "Guest"}
            </div>

            <div
              style={{
                fontSize: "13px",
                color: "#cbd5e1",
              }}
            >
              {user?.email}
            </div>
          </div>
        </div>

        <div
          style={{
            padding: "20px 15px",
          }}
        >
          {menu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "14px",
                padding: "14px 18px",
                marginBottom: "10px",
                borderRadius: "10px",
                textDecoration: "none",
                color: "#fff",
                background:
                  location.pathname === item.path
                    ? COLORS.primary
                    : "transparent",
                transition: ".3s",
                fontWeight: "500",
              }}
            >
              {item.icon}
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      <div
        style={{
          padding: "20px",
        }}
      >
        <button
          onClick={logout}
          style={{
            width: "100%",
            background: COLORS.danger,
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            padding: "14px",
            cursor: "pointer",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "10px",
            fontSize: "15px",
            fontWeight: "600",
          }}
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;