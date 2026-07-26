import { useEffect, useState } from "react";
import axios from "axios";
import {
  DragDropContext,
  Droppable,
  Draggable,
} from "@hello-pangea/dnd";

import Sidebar from "../../components/Sidebar";
import Navbar from "../../components/Navbar";

const columns = [
  {
    id: "Todo",
    title: "📋 Todo",
    color: "#ef4444",
  },
  {
    id: "In Progress",
    title: "🚀 In Progress",
    color: "#3b82f6",
  },
  {
    id: "Review",
    title: "🧐 Review",
    color: "#f59e0b",
  },
  {
    id: "Completed",
    title: "✅ Completed",
    color: "#22c55e",
  },
];

const Kanban = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");

      const { data } = await axios.get(
        "http://localhost:5000/api/task/my-tasks",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setTasks(data.tasks);
    } catch (err) {
      console.log(err.response?.data || err.message);
    }
  };

  const onDragEnd = async (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;

    if (destination.droppableId === result.source.droppableId) return;

    const updated = tasks.map((task) =>
      task._id === draggableId
        ? {
            ...task,
            status: destination.droppableId,
          }
        : task
    );

    setTasks(updated);

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/task/${draggableId}`,
        {
          status: destination.droppableId,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (err) {
      console.log(err.response?.data || err.message);
      fetchTasks();
    }
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f4f7fb",
      }}
    >
      <Sidebar />

      <div style={{ flex: 1 }}>
        <Navbar />

        <div style={{ padding: "30px" }}>
          <h2
            style={{
              marginBottom: "25px",
              color: "#1e293b",
              fontSize: "34px",
              fontWeight: "700",
            }}
          >
            📌 Kanban Board
          </h2>

          <DragDropContext onDragEnd={onDragEnd}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: "22px",
              }}
            >
              {columns.map((column) => {
                const columnTasks = tasks.filter(
                  (task) => task.status === column.id
                );

                return (
                  <Droppable
                    key={column.id}
                    droppableId={column.id}
                  >
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        style={{
                          background: snapshot.isDraggingOver
                            ? "#eef4ff"
                            : "#fff",
                          borderRadius: "18px",
                          padding: "18px",
                          minHeight: "650px",
                          transition: ".25s",
                          boxShadow:
                            "0 8px 20px rgba(0,0,0,.08)",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            marginBottom: "20px",
                          }}
                        >
                          <h3
                            style={{
                              color: column.color,
                              margin: 0,
                            }}
                          >
                            {column.title}
                          </h3>

                          <div
                            style={{
                              background: column.color,
                              color: "#fff",
                              width: "28px",
                              height: "28px",
                              borderRadius: "50%",
                              display: "flex",
                              justifyContent: "center",
                              alignItems: "center",
                              fontWeight: "600",
                            }}
                          >
                            {columnTasks.length}
                          </div>
                        </div>

                        {columnTasks.map((task, index) => (
                          <Draggable
                            key={task._id}
                            draggableId={task._id}
                            index={index}
                          >
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                style={{
                                  background: "#fff",
                                  borderLeft: `5px solid ${column.color}`,
                                  borderRadius: "12px",
                                  padding: "15px",
                                  marginBottom: "15px",
                                  cursor: "grab",
                                  boxShadow: snapshot.isDragging
                                    ? "0 15px 30px rgba(0,0,0,.18)"
                                    : "0 4px 12px rgba(0,0,0,.08)",
                                  transform: snapshot.isDragging
                                    ? "rotate(2deg)"
                                    : "none",
                                  transition: ".2s",
                                  ...provided.draggableProps.style,
                                }}
                              >
                                <h4
                                  style={{
                                    marginBottom: "8px",
                                    color: "#111827",
                                  }}
                                >
                                  {task.title}
                                </h4>

                                <p
                                  style={{
                                    color: "#64748b",
                                    fontSize: "14px",
                                    minHeight: "45px",
                                  }}
                                >
                                  {task.description}
                                </p>

                                <div
                                  style={{
                                    display: "flex",
                                    justifyContent:
                                      "space-between",
                                    marginTop: "15px",
                                    fontSize: "13px",
                                  }}
                                >
                                  <span>
                                    🔥 {task.priority}
                                  </span>

                                  <span>
                                    📅{" "}
                                    {task.dueDate
                                      ? new Date(
                                          task.dueDate
                                        ).toLocaleDateString()
                                      : "-"}
                                  </span>
                                </div>
                              </div>
                            )}
                          </Draggable>
                        ))}

                        {provided.placeholder}

                        {columnTasks.length === 0 && (
                          <div
                            style={{
                              marginTop: "20px",
                              textAlign: "center",
                              color: "#94a3b8",
                              fontSize: "14px",
                            }}
                          >
                            Drop tasks here
                          </div>
                        )}
                      </div>
                    )}
                  </Droppable>
                );
              })}
            </div>
          </DragDropContext>
        </div>
      </div>
    </div>
  );
};

export default Kanban;