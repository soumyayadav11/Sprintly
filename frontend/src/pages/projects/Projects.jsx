import { useEffect, useState } from "react";
import { getMyProjects } from "../../services/projectService";
import ProjectCard from "../../components/projects/ProjectCard";
import CreateProjectModal from "../../components/projects/CreateProjectModal";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const totalProjects = projects.length;

const completedProjects = projects.filter(
  (project) => project.status === "Completed"
).length;

const inProgressProjects = projects.filter(
  (project) => project.status === "In Progress"
).length;

const planningProjects = projects.filter(
  (project) => project.status === "Planning"
).length;
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const data = await getMyProjects();
      setProjects(data.projects);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      style={{
        padding: "40px",
        background: "#f8fafc",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "35px",
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              fontSize: "34px",
              color: "#1e293b",
            }}
          >
            Projects
          </h1>

          <p
            style={{
              color: "#64748b",
              marginTop: "8px",
            }}
          >
            Manage all your projects
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          style={{
            background: "#2563eb",
            color: "#fff",
            border: "none",
            padding: "14px 22px",
            borderRadius: "10px",
            cursor: "pointer",
            fontWeight: "600",
            fontSize: "15px",
          }}
        >
          + New Project
        </button>
      </div>
      <div
  style={{
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: "20px",
    marginBottom: "35px",
  }}
>
  {[
    {
      title: "Total Projects",
      value: totalProjects,
      color: "#2563eb",
    },
    {
      title: "Completed",
      value: completedProjects,
      color: "#16a34a",
    },
    {
      title: "In Progress",
      value: inProgressProjects,
      color: "#f59e0b",
    },
    {
      title: "Planning",
      value: planningProjects,
      color: "#7c3aed",
    },
  ].map((card) => (
    <div
      key={card.title}
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "22px",
        boxShadow: "0 10px 25px rgba(0,0,0,.06)",
      }}
    >
      <p
        style={{
          margin: 0,
          color: "#64748b",
          fontSize: "14px",
        }}
      >
        {card.title}
      </p>

      <h2
        style={{
          marginTop: "12px",
          color: card.color,
          fontSize: "34px",
          marginBottom: 0,
        }}
      >
        {card.value}
      </h2>
    </div>
  ))}
</div>

      {/* Project List */}
      {projects.length === 0 ? (
        <div
          style={{
            background: "#fff",
            padding: "60px",
            borderRadius: "15px",
            textAlign: "center",
            boxShadow: "0 8px 25px rgba(0,0,0,.08)",
          }}
        >
          <h2>No Projects Yet</h2>

          <p style={{ color: "#64748b" }}>
            Create your first project to get started.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(350px,1fr))",
            gap: "25px",
          }}
        >
          {projects.map((project) => (
            <ProjectCard
              key={project._id}
              project={project}
            />
          ))}
        </div>
      )}

      {showModal && (
        <CreateProjectModal
          closeModal={() => setShowModal(false)}
          refreshProjects={fetchProjects}
        />
      )}
    </div>
  );
};

export default Projects;