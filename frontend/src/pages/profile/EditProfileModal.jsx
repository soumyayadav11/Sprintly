import { useState } from "react";
import axios from "axios";

const EditProfileModal = ({
  user,
  onClose,
  onProfileUpdated,
}) => {
  const [name, setName] = useState(user.name);
  const [loading, setLoading] = useState(false);

  const updateProfile = async () => {
    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const { data } = await axios.put(
        "http://localhost:5000/api/profile/update",
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      );

      onProfileUpdated(data.user);

      alert("Profile updated successfully");

      onClose();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,.45)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 999,
      }}
    >
      <div
        style={{
          width: "420px",
          background: "#fff",
          borderRadius: "15px",
          padding: "30px",
        }}
      >
        <h2>Edit Profile</h2>

        <div
          style={{
            marginTop: "20px",
          }}
        >
          <label>Name</label>

          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "8px",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          />
        </div>

        <div
          style={{
            marginTop: "25px",
            display: "flex",
            justifyContent: "flex-end",
            gap: "12px",
          }}
        >
          <button
            onClick={onClose}
            style={{
              padding: "10px 18px",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>

          <button
            onClick={updateProfile}
            disabled={loading}
            style={{
              background: "#2563eb",
              color: "#fff",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            {loading ? "Updating..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditProfileModal;