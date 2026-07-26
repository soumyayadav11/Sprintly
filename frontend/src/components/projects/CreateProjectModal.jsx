import { useEffect, useState } from "react";
import {
  createProject,
  getMyTeams,
} from "../../services/projectService";

const CreateProjectModal = ({ closeModal, refreshProjects }) => {
  const [teams, setTeams] = useState([]);

  const [formData, setFormData] = useState({
  title: "",
  description: "",
  teams: [],
  priority: "Medium",
  status: "Planning",
  deadline: "",
});

  useEffect(() => {
    fetchTeams();
  }, []);

  const fetchTeams = async () => {
    try {
      const data = await getMyTeams();
      setTeams(data.teams);
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleTeamSelection = (teamId) => {
  setFormData((prev) => ({
    ...prev,
    teams: prev.teams.includes(teamId)
      ? prev.teams.filter((id) => id !== teamId)
      : [...prev.teams, teamId],
  }));
};

  const handleSubmit = async () => {
    try {
      await createProject(formData);

      alert("Project Created!");

      refreshProjects();

      closeModal();
    } catch (error) {
      alert(error.response?.data?.message);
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
      }}
    >
      <div
        style={{
          background: "#fff",
          width: "520px",
          borderRadius: "15px",
          padding: "30px",
        }}
      >
        <h2>Create Project</h2>

        <input
          name="title"
          placeholder="Project Title"
          onChange={handleChange}
          style={inputStyle}
        />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
          style={inputStyle}
        />

        <div
  style={{
    marginTop: "15px",
  }}
>
  <h4
    style={{
      marginBottom: "10px",
      color: "#334155",
    }}
  >
    Assign Teams
  </h4>

  <div
    style={{
      border: "1px solid #cbd5e1",
      borderRadius: "10px",
      padding: "15px",
      maxHeight: "180px",
      overflowY: "auto",
    }}
  >
    {teams.map((team) => (
      <label
        key={team._id}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          padding: "8px 0",
          cursor: "pointer",
        }}
      >
        <input
          type="checkbox"
          checked={formData.teams.includes(team._id)}
          onChange={() => handleTeamSelection(team._id)}
        />

        {team.name}
      </label>
    ))}
  </div>
</div>
        <select
          name="priority"
          onChange={handleChange}
          style={inputStyle}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Critical</option>
        </select>

        <select
          name="status"
          onChange={handleChange}
          style={inputStyle}
        >
          <option>Planning</option>
          <option>Todo</option>
          <option>In Progress</option>
          <option>Testing</option>
          <option>Completed</option>
        </select>

        <input
          type="date"
          name="deadline"
          onChange={handleChange}
          style={inputStyle}
        />

        <button
          onClick={handleSubmit}
          style={{
            width: "100%",
            padding: "14px",
            background: "#2563eb",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            marginTop: "15px",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Create Project
        </button>

        <button
          onClick={closeModal}
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "10px",
            background: "#e2e8f0",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

const inputStyle = {
  width: "100%",
  padding: "12px",
  marginTop: "15px",
  borderRadius: "8px",
  border: "1px solid #cbd5e1",
};

export default CreateProjectModal;