import { useEffect, useState } from "react";

import { getAllTasks } from "../../services/taskService";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

import TaskCard from "../../components/tasks/TaskCard";
import CreateTaskModal from "../../components/tasks/CreateTaskModal";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const data = await getAllTasks();
      setTasks(data);
    } catch (error) {
      console.log(error);
    }
  };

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

        <div style={{ padding: "30px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              marginBottom: "30px",
            }}
          >
            <div>
              <h1
                style={{
                  margin: 0,
                }}
              >
                Tasks
              </h1>

              <p
                style={{
                  color: "#64748b",
                  marginTop: "8px",
                }}
              >
                Manage all your project tasks.
              </p>
            </div>

            <button
              onClick={() => setOpenModal(true)}
              style={{
                background: "#2563eb",
                color: "#fff",
                border: "none",
                padding: "12px 20px",
                borderRadius: "10px",
                cursor: "pointer",
                fontWeight: "600",
                fontSize: "15px",
              }}
            >
              + Create Task
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gap: "20px",
            }}
          >
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                />
              ))
            ) : (
              <div
                style={{
                  background: "#fff",
                  padding: "40px",
                  borderRadius: "16px",
                  textAlign: "center",
                  color: "#64748b",
                  boxShadow: "0 8px 20px rgba(0,0,0,.08)",
                }}
              >
                No Tasks Found
              </div>
            )}
          </div>

          <CreateTaskModal
            open={openModal}
            onClose={() => setOpenModal(false)}
            refreshTasks={fetchTasks}
          />
        </div>
      </div>
    </div>
  );
};

export default Tasks;