import axios from "axios";

const MemberList = ({ team }) => {
  const removeMember = async (userId) => {
    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/team/${team._id}/remove-member`,
        { userId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Member Removed Successfully!");
      window.location.reload();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div>
      <h3
        style={{
          marginBottom: "15px",
          color: "#1e293b",
          fontSize: "19px",
        }}
      >
        Team Members ({team.members.length})
      </h3>

      <div
        style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
          borderRadius: "12px",
          padding: "16px",
        }}
      >
        {team.members.map((member, index) => (
          <div
            key={member._id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "12px 0",
              borderBottom:
                index !== team.members.length - 1
                  ? "1px solid #e2e8f0"
                  : "none",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  background: "#2563eb",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: "700",
                }}
              >
                {member.name.charAt(0).toUpperCase()}
              </div>

              <div>
                <div
                  style={{
                    fontWeight: "600",
                    color: "#1e293b",
                  }}
                >
                  {member.name}
                </div>

                <div
                  style={{
                    color: "#64748b",
                    fontSize: "13px",
                  }}
                >
                  {member.email}
                </div>
              </div>
            </div>

            {member._id === team.owner._id ? (
              <span
                style={{
                  background: "#2563eb",
                  color: "#fff",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "11px",
                  fontWeight: "700",
                }}
              >
                OWNER
              </span>
            ) : (
              <button
                onClick={() => removeMember(member._id)}
                style={{
                  background: "#ef4444",
                  color: "#fff",
                  border: "none",
                  padding: "8px 14px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "13px",
                }}
              >
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MemberList;