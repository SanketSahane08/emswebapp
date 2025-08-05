import React from "react";
import { Link } from "react-router-dom";

export default function EmployeeDashboard() {
  const styles = {
    container: {
      background: "#1e1e2f",
      color: "#f1f1f1",
      minHeight: "100vh",
      padding: "40px",
      fontFamily: "Segoe UI, sans-serif",
    },
    title: {
      textAlign: "center",
      fontSize: "32px",
      marginBottom: "30px",
    },
    grid: {
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px",
    },
    card: {
      background: "#2c2c3e",
      padding: "20px",
      borderRadius: "12px",
      boxShadow: "0 0 10px rgba(255, 255, 255, 0.05)",
      textAlign: "center",
      transition: "all 0.3s ease",
      textDecoration: "none",
      color: "#fff",
    },
    cardHover: {
      transform: "scale(1.05)",
      background: "#383854",
    },
  };

  const dashboardItems = [
    { label: "👤 View/Edit Profile", link: "/profile" },
    { label: "🕒 Mark Attendance", link: "/attendance/mark" },
    { label: "📅 View Attendance History", link: "/attendance/history" },
    { label: "📝 Apply for Leave", link: "/leave/apply" },
    { label: "📋 View Leave Status", link: "/leave/status" },
    { label: "💰 View Salary & Payslips", link: "/salary" },
    { label: "📆 View Holiday Calendar", link: "/calendar" },
    { label: "🚪 Logout", link: "/logout" },
  ];

  const [hoveredIndex, setHoveredIndex] = React.useState(null);

  return (
    <div style={styles.container}>
      <div style={styles.title}>👨‍💼 Employee Dashboard</div>
      <div style={styles.grid}>
        {dashboardItems.map((item, index) => (
          <Link
            key={index}
            to={item.link}
            style={{
              ...styles.card,
              ...(hoveredIndex === index ? styles.cardHover : {}),
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
