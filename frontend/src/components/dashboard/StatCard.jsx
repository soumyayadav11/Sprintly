const StatCard = ({ title, value, icon, color }) => {
  return (
    <div
      style={{
        background: "#fff",
        borderRadius: "16px",
        padding: "22px",
        boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        transition: "0.3s",
        cursor: "pointer",
      }}
    >
      <div>
        <p
          style={{
            margin: 0,
            color: "#64748b",
            fontSize: "14px",
            fontWeight: "500",
          }}
        >
          {title}
        </p>

        <h2
          style={{
            margin: "10px 0 0",
            fontSize: "32px",
            color: "#1e293b",
          }}
        >
          {value}
        </h2>
      </div>

      <div
        style={{
          width: "60px",
          height: "60px",
          borderRadius: "16px",
          background: color,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "28px",
        }}
      >
        {icon}
      </div>
    </div>
  );
};

export default StatCard;