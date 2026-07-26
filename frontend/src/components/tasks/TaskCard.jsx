import {
  deleteTask,
  updateTask,
} from "../../services/taskService";

const TaskCard = ({ task }) => {
  const statusColors = {
    Todo: "#ef4444",
    "In Progress": "#f59e0b",
    Review: "#3b82f6",
    Completed: "#22c55e",
  };

  const priorityColors = {
    Low: "#22c55e",
    Medium: "#f59e0b",
    High: "#ef4444",
  };

  const handleDelete = async () => {
    const confirm = window.confirm(
      "Delete this task?"
    );

    if (!confirm) return;

    try {
      await deleteTask(task._id);

      alert("Task Deleted");

      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  const handleStatusChange = async (e) => {
    try {
      await updateTask(task._id, {
        status: e.target.value,
      });

      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message);
    }
  };

  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "18px",
        padding: "24px",
        boxShadow: "0 8px 20px rgba(0,0,0,.08)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2
          style={{
            margin: 0,
            color: "#1e293b",
          }}
        >
          {task.title}
        </h2>

        <span
          style={{
            background:
              priorityColors[task.priority],
            color: "#fff",
            padding: "6px 14px",
            borderRadius: "20px",
            fontSize: "12px",
            fontWeight: "600",
          }}
        >
          {task.priority}
        </span>
      </div>

      <p
        style={{
          color: "#64748b",
          marginTop: "12px",
          lineHeight: "1.6",
        }}
      >
        {task.description}
      </p>

      <hr />

      <p>
        <strong>📁 Project:</strong>{" "}
        {task.project?.title}
      </p>

      <p>
        <strong>👤 Assigned To:</strong>{" "}
        {task.assignedTo?.name}
      </p>

      <p>
        <strong>📅 Due Date:</strong>{" "}
        {task.dueDate
          ? new Date(
              task.dueDate
            ).toLocaleDateString()
          : "No Deadline"}
      </p>

      <div
        style={{
          marginTop: "18px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <select
          value={task.status}
          onChange={handleStatusChange}
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: `2px solid ${
              statusColors[task.status]
            }`,
            color:
              statusColors[task.status],
            fontWeight: "600",
          }}
        >
          <option>Todo</option>
          <option>In Progress</option>
          <option>Review</option>
          <option>Completed</option>
        </select>

        <button
          onClick={handleDelete}
          style={{
            background: "#ef4444",
            color: "#fff",
            border: "none",
            padding: "10px 18px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TaskCard;