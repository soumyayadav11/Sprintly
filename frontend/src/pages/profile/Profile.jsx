import { useEffect, useState } from "react";
import axios from "axios";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";
import EditProfileModal from "./EditProfileModal";
import ChangePasswordModal from "./ChangePasswordModal";

const Profile = () => {
  const [user, setUser] = useState(null);

  const [showEdit, setShowEdit] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(data.user);
      localStorage.setItem("user", JSON.stringify(data.user));
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  if (!user) {
    return <h2 style={{ padding: "40px" }}>Loading...</h2>;
  }

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f5f7fb",
      }}
    >
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div
          style={{
            padding: "40px",
          }}
        >
          <div
            style={{
              maxWidth: "700px",
              margin: "0 auto",
              background: "#fff",
              borderRadius: "18px",
              padding: "40px",
              boxShadow: "0 8px 25px rgba(0,0,0,.08)",
            }}
          >
            <div
              style={{
                textAlign: "center",
                marginBottom: "30px",
              }}
            >
              <div
                style={{
                  width: "100px",
                  height: "100px",
                  borderRadius: "50%",
                  background: "#2563eb",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "36px",
                  fontWeight: "bold",
                  margin: "0 auto 20px",
                }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>

              <h2>{user.name}</h2>

              <p style={{ color: "#64748b" }}>
                {user.role}
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gap: "20px",
              }}
            >
              <div>
                <strong>Name</strong>

                <div
                  style={{
                    marginTop: "8px",
                    padding: "12px",
                    background: "#f8fafc",
                    borderRadius: "10px",
                  }}
                >
                  {user.name}
                </div>
              </div>

              <div>
                <strong>Email</strong>

                <div
                  style={{
                    marginTop: "8px",
                    padding: "12px",
                    background: "#f8fafc",
                    borderRadius: "10px",
                  }}
                >
                  {user.email}
                </div>
              </div>

              <div>
                <strong>Role</strong>

                <div
                  style={{
                    marginTop: "8px",
                    padding: "12px",
                    background: "#f8fafc",
                    borderRadius: "10px",
                  }}
                >
                  {user.role}
                </div>
              </div>

              <div>
                <strong>Joined</strong>

                <div
                  style={{
                    marginTop: "8px",
                    padding: "12px",
                    background: "#f8fafc",
                    borderRadius: "10px",
                  }}
                >
                  {new Date(user.createdAt).toLocaleDateString()}
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: "30px",
                display: "flex",
                gap: "15px",
              }}
            >
              <button
                onClick={() => setShowEdit(true)}
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Edit Profile
              </button>

              <button
                onClick={() => setShowPassword(true)}
                style={{
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  padding: "12px 20px",
                  borderRadius: "10px",
                  cursor: "pointer",
                  fontWeight: "600",
                }}
              >
                Change Password
              </button>
            </div>
          </div>
        </div>
      </div>

      {showEdit && (
        <EditProfileModal
          user={user}
          onClose={() => setShowEdit(false)}
          onProfileUpdated={(updatedUser) => {
            setUser(updatedUser);
            localStorage.setItem("user", JSON.stringify(updatedUser));
          }}
        />
      )}

      <ChangePasswordModal
        open={showPassword}
        onClose={() => setShowPassword(false)}
      />
    </div>
  );
};

export default Profile;