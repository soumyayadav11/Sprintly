import { useEffect, useState } from "react";
import axios from "axios";

const AddMember = ({ team }) => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/auth/users",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(data.users);
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  };

  const addMember = async () => {
    if (!selectedUser) {
      return alert("Please select a user");
    }

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/team/${team._id}/add-member`,
        {
          userId: selectedUser,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Member Added Successfully!");
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      style={{
        borderTop: "1px solid #e2e8f0",
        paddingTop: "20px",
      }}
    >
      <h3
        style={{
          marginBottom: "15px",
          color: "#1e293b",
        }}
      >
        Add New Member
      </h3>

      <select
        value={selectedUser}
        onChange={(e) => setSelectedUser(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "10px",
          border: "1px solid #cbd5e1",
          marginBottom: "15px",
        }}
      >
        <option value="">Select User</option>

        {users.map((user) => (
          <option key={user._id} value={user._id}>
            {user.name} ({user.email})
          </option>
        ))}
      </select>

      <button
        onClick={addMember}
        style={{
          width: "100%",
          padding: "13px",
          background: "#2563eb",
          color: "#fff",
          border: "none",
          borderRadius: "10px",
          cursor: "pointer",
          fontWeight: "600",
        }}
      >
        Add Member
      </button>
    </div>
  );
};

export default AddMember;