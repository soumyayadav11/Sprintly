import { useEffect, useState } from "react";
import axios from "axios";
import { createTask } from "../../services/taskService";

const CreateTaskModal = ({
  open,
  onClose,
  refreshTasks,
}) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [project, setProject] = useState("");
  const [assignedTo, setAssignedTo] = useState("");

  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Todo");
  const [dueDate, setDueDate] = useState("");

  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (open) {
      fetchProjects();
      fetchUsers();
    }
  }, [open]);

  const fetchProjects = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/project/my-projects",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setProjects(data.projects);
    } catch (error) {
      console.log(error);
    }
  };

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
      console.log(error);
    }
  };
  const handleCreateTask = async () => {
  if (!title || !project || !assignedTo) {
    return alert("Please fill all required fields");
  }

  try {
    await createTask({
      title,
      description,
      project,
      assignedTo,
      priority,
      status,
      dueDate,
    });

    alert("Task Created Successfully!");

    refreshTasks();

    onClose();

    setTitle("");
    setDescription("");
    setProject("");
    setAssignedTo("");
    setPriority("Medium");
    setStatus("Todo");
    setDueDate("");
  } catch (error) {
    alert(error.response?.data?.message || "Something went wrong");
  }
};
const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "16px",
  borderRadius: "10px",
  border: "1px solid #cbd5e1",
  fontSize: "15px",
  boxSizing: "border-box",
};
if (!open) return null;
return (
  <div
    style={{
      position: "fixed",
      inset: 0,
      background: "rgba(0,0,0,0.45)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 1000,
    }}
  >
    <div
      style={{
        width: "500px",
        background: "#fff",
        borderRadius: "18px",
        padding: "30px",
        boxShadow: "0 15px 40px rgba(0,0,0,.2)",
      }}
    >
      <h2
        style={{
          marginTop: 0,
          marginBottom: "25px",
          color: "#1e293b",
        }}
      >
        Create New Task
      </h2>

      <input
        type="text"
        placeholder="Task Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={inputStyle}
      />

      <textarea
        placeholder="Description"
        rows="4"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        style={{
          ...inputStyle,
          resize: "none",
        }}
      />

      <select
        value={project}
        onChange={(e) => setProject(e.target.value)}
        style={inputStyle}
      >
        <option value="">Select Project</option>

        {projects.map((p) => (
          <option key={p._id} value={p._id}>
            {p.title}
          </option>
        ))}
      </select>

      <select
        value={assignedTo}
        onChange={(e) => setAssignedTo(e.target.value)}
        style={inputStyle}
      >
        <option value="">Assign User</option>

        {users.map((u) => (
          <option key={u._id} value={u._id}>
            {u.name}
          </option>
        ))}
      </select>

      <div
        style={{
          display: "flex",
          gap: "12px",
        }}
      >
        <select
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          style={{
            ...inputStyle,
            flex: 1,
          }}
        >
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{
            ...inputStyle,
            flex: 1,
          }}
        >
          <option>Todo</option>
          <option>In Progress</option>
          <option>Review</option>
          <option>Completed</option>
        </select>
      </div>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        style={inputStyle}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          gap: "12px",
          marginTop: "25px",
        }}
      >
        <button
          onClick={onClose}
          style={{
            padding: "12px 20px",
            border: "none",
            borderRadius: "10px",
            background: "#cbd5e1",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>

        <button
          onClick={handleCreateTask}
          style={{
            padding: "12px 22px",
            border: "none",
            borderRadius: "10px",
            background: "#2563eb",
            color: "#fff",
            cursor: "pointer",
            fontWeight: "600",
          }}
        >
          Create Task
        </button>
      </div>
    </div>
  </div>
);


};

export default CreateTaskModal;