import axios from "axios";

const DeleteTeamModal = ({ team }) => {
  const deleteTeam = async () => {
    const confirmDelete = window.confirm(
      `Delete "${team.name}" permanently?`
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/team/${team._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Team Deleted Successfully!");

      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <button
      onClick={deleteTeam}
      style={{
        width: "100%",
        marginTop: "15px",
        padding: "12px",
        background: "#ef4444",
        color: "#fff",
        border: "none",
        borderRadius: "10px",
        cursor: "pointer",
        fontWeight: "600",
      }}
    >
      Delete Team
    </button>
  );
};

export default DeleteTeamModal;