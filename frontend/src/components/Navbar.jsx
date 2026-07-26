import { FaBell, FaSearch } from "react-icons/fa";
import COLORS from "../styles/colors";

const Navbar = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div
      style={{
        height: "75px",
        background: "#fff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 35px",
        borderBottom: "1px solid #e2e8f0",
      }}
    >
      {/* Left */}
      <div>
        <h2
          style={{
            margin: 0,
            color: COLORS.text,
            fontSize: "26px",
            fontWeight: "700",
          }}
        >
          Welcome, {user?.name || "User"} 👋
        </h2>

        <p
          style={{
            margin: "4px 0 0",
            color: COLORS.secondaryText,
            fontSize: "14px",
          }}
        >
          Manage your projects and teams efficiently.
        </p>
      </div>

      {/* Right */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {/* Search */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#f1f5f9",
            padding: "10px 15px",
            borderRadius: "10px",
            width: "250px",
          }}
        >
          <FaSearch color="#64748b" />

          <input
            type="text"
            placeholder="Search..."
            style={{
              border: "none",
              background: "transparent",
              outline: "none",
              marginLeft: "10px",
              width: "100%",
              fontSize: "14px",
            }}
          />
        </div>

        {/* Notification */}
        <div
          style={{
            position: "relative",
            cursor: "pointer",
          }}
        >
          <FaBell
            size={22}
            color="#475569"
          />

          <span
            style={{
              position: "absolute",
              top: "-6px",
              right: "-8px",
              width: "18px",
              height: "18px",
              borderRadius: "50%",
              background: COLORS.danger,
              color: "#fff",
              fontSize: "11px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontWeight: "600",
            }}
          >
            3
          </span>
        </div>

        {/* Avatar */}
        <div
          style={{
            width: "42px",
            height: "42px",
            borderRadius: "50%",
            background: COLORS.primary,
            color: "#fff",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "700",
            fontSize: "17px",
          }}
        >
          {user?.name?.charAt(0).toUpperCase() || "U"}
        </div>
      </div>
    </div>
  );
};

export default Navbar;