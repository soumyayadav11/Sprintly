import { useState } from "react";
import axios from "axios";

const CreateTeamModal = ({ closeModal, refreshTeams }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const createTeam = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/team/create",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Team Created Successfully!");

      refreshTeams();

      closeModal();
    } catch (error) {
      console.log(error.response?.data || error.message);

      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.4)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <form
        onSubmit={createTeam}
        style={{
          background: "#fff",
          width: "400px",
          padding: "25px",
          borderRadius: "12px",
        }}
      >
        <h2>Create Team</h2>

        <input
          type="text"
          name="name"
          placeholder="Team Name"
          value={formData.name}
          onChange={handleChange}
          required
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "15px",
            marginBottom: "15px",
          }}
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          rows="4"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "12px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Create Team
        </button>
      </form>
    </div>
  );
};

export default CreateTeamModal;