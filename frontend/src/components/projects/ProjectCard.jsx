import { useState } from "react";
import axios from "axios";

const ProjectCard = ({ project }) => {
  const [editing, setEditing] = useState(false);

  const [title, setTitle] = useState(project.title);
  const [description, setDescription] = useState(project.description);
  const [status, setStatus] = useState(project.status);
  const [priority, setPriority] = useState(project.priority);

  const updateProject = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/project/${project._id}`,
        {
          title,
          description,
          status,
          priority,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Project Updated Successfully!");
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const deleteProject = async () => {
    const confirmDelete = window.confirm(
      "Delete this project permanently?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/project/${project._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Project Deleted Successfully!");
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (    <>
      <div
        style={{
          background: "#fff",
          borderRadius: "18px",
          padding: "24px",
          boxShadow: "0 8px 20px rgba(0,0,0,.08)",
          display: "flex",
          flexDirection: "column",
          gap: "18px",
        }}
      >
        {/* Title */}
        <div>
          <h2
            style={{
              margin: 0,
              color: "#1e293b",
              fontSize: "24px",
            }}
          >
            {project.title}
          </h2>

          <p
            style={{
              marginTop: "10px",
              color: "#64748b",
              lineHeight: "1.6",
            }}
          >
            {project.description}
          </p>
        </div>

        <hr
          style={{
            border: "none",
            borderTop: "1px solid #e2e8f0",
          }}
        />

        {/* Teams */}
        <div>
          <p
            style={{
              fontWeight: "600",
              marginBottom: "10px",
              color: "#334155",
            }}
          >
            Teams
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px",
            }}
          >
            {project.teams?.map((team) => (
              <span
                key={team._id}
                style={{
                  background: "#dbeafe",
                  color: "#2563eb",
                  padding: "6px 14px",
                  borderRadius: "999px",
                  fontSize: "13px",
                  fontWeight: "600",
                }}
              >
                {team.name}
              </span>
            ))}
          </div>
        </div>

        {/* Status & Priority */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
          }}
        >
          <div>
            <strong>Status</strong>
            <div
              style={{
                color: "#2563eb",
                marginTop: "5px",
              }}
            >
              {project.status}
            </div>
          </div>

          <div>
            <strong>Priority</strong>
            <div
              style={{
                color: "#f59e0b",
                marginTop: "5px",
              }}
            >
              {project.priority}
            </div>
          </div>
        </div>

        {/* Progress */}
        <div>
          <strong>Progress</strong>

          <div
            style={{
              marginTop: "10px",
              height: "10px",
              background: "#e2e8f0",
              borderRadius: "20px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${project.progress || 0}%`,
                background: "#2563eb",
                height: "100%",
              }}
            />
          </div>

          <div
            style={{
              marginTop: "8px",
              color: "#64748b",
            }}
          >
            {project.progress || 0}% Completed
          </div>
        </div>

        {/* Deadline */}
        {project.deadline && (
          <div>
            <strong>Deadline</strong>

            <div
              style={{
                marginTop: "5px",
                color: "#475569",
              }}
            >
              {new Date(project.deadline).toLocaleDateString()}
            </div>
          </div>
        )}

        {/* Buttons */}
        <div
          style={{
            display: "flex",
            gap: "12px",
          }}
        >
          <button
            onClick={() => setEditing(true)}
            style={{
              flex: 1,
              padding: "12px",
              background: "#f59e0b",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            ✏️ Edit
          </button>

          <button
            onClick={deleteProject}
            style={{
              flex: 1,
              padding: "12px",
              background: "#ef4444",
              color: "#fff",
              border: "none",
              borderRadius: "10px",
              cursor: "pointer",
              fontWeight: "600",
            }}
          >
            🗑 Delete
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      {editing && (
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
              width: "450px",
              background: "#fff",
              padding: "25px",
              borderRadius: "15px",
              display: "flex",
              flexDirection: "column",
              gap: "15px",
            }}
          >
            <h2>Edit Project</h2>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Project Title"
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description"
              style={{
                padding: "12px",
                borderRadius: "8px",
                border: "1px solid #ccc",
              }}
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              style={{
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <option>Not Started</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              style={{
                padding: "12px",
                borderRadius: "8px",
              }}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <div
              style={{
                display: "flex",
                gap: "10px",
              }}
            >
              <button
                onClick={updateProject}
                style={{
                  flex: 1,
                  background: "#2563eb",
                  color: "#fff",
                  border: "none",
                  padding: "12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Save Changes
              </button>

              <button
                onClick={() => setEditing(false)}
                style={{
                  flex: 1,
                  background: "#e5e7eb",
                  border: "none",
                  padding: "12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectCard;