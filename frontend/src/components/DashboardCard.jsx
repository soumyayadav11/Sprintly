const DashboardCard = ({ title, value }) => {
  return (
    <div
      style={{
        background: "white",
        padding: "25px",
        borderRadius: "12px",
        boxShadow: "0 0 10px rgba(0,0,0,.1)",
        minWidth: "220px",
      }}
    >
      <h3>{title}</h3>

      <h1>{value}</h1>
    </div>
  );
};

export default DashboardCard;