import React from "react";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const userEmail = "Teacher"; // You can later decode this from the JWT token

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.welcomeCard}>
          <h1>Welcome, {userEmail}! 👋</h1>
          <p>This is your Teacher Management System Dashboard.</p>
          <hr style={styles.divider} />
          <div style={styles.statsRow}>
            <div style={styles.statBox}>
              <h3>Quick Actions</h3>
              <p>Manage teacher records or view registered users using the navigation above.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { backgroundColor: "#f4f7f6", minHeight: "100vh" },
  container: { padding: "40px", display: "flex", justifyContent: "center" },
  welcomeCard: { backgroundColor: "white", padding: "30px", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.1)", width: "100%", maxWidth: "800px" },
  divider: { margin: "20px 0", border: "0", borderTop: "1px solid #eee" },
  statsRow: { marginTop: "20px" },
  statBox: { padding: "20px", backgroundColor: "#e8f4fd", borderRadius: "8px", borderLeft: "5px solid #3498db" }
};