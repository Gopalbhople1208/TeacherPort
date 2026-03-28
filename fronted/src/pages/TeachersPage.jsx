import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchTeachers = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get("http://localhost:8080/teachers", {
          headers: { 
            Authorization: `Bearer ${token}` 
          }
        });
        setTeachers(res.data);
      } catch (err) {
        console.error("Failed to fetch teachers", err);
        setError("Could not load teacher records. Please ensure you are logged in.");
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Teacher Directory</h2>
          <p style={styles.subtitle}>Viewing all registered educators and their affiliations.</p>
        </div>

        {error && <div style={styles.errorCard}>{error}</div>}

        {loading ? (
          <div style={styles.loader}>Loading Teacher Data...</div>
        ) : (
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead>
                <tr style={styles.thead}>
                  <th style={styles.th}>Full Name</th>
                  <th style={styles.th}>Email Address</th>
                  <th style={styles.th}>University</th>
                  <th style={styles.th}>Gender</th>
                  <th style={styles.th}>Year Joined</th>
                </tr>
              </thead>
              <tbody>
                {teachers.length > 0 ? (
                  teachers.map((t, index) => (
                    <tr key={t.id} style={index % 2 === 0 ? styles.tr : styles.trStriped}>
                      <td style={styles.td}>
                        <strong>{t.first_name} {t.last_name}</strong>
                      </td>
                      <td style={styles.td}>{t.email}</td>
                      <td style={styles.td}>{t.university_name}</td>
                      <td style={styles.td}>
                        <span style={t.gender === 'Male' ? styles.badgeMale : styles.badgeFemale}>
                          {t.gender}
                        </span>
                      </td>
                      <td style={styles.td}>{t.year_joined}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={styles.noData}>No teachers found in the system.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: { backgroundColor: "#f8f9fa", minHeight: "100vh" },
  container: { padding: "40px", maxWidth: "1200px", margin: "0 auto" },
  header: { marginBottom: "30px" },
  title: { color: "#2c3e50", margin: "0", fontSize: "24px" },
  subtitle: { color: "#7f8c8d", marginTop: "5px" },
  tableWrapper: { backgroundColor: "white", borderRadius: "10px", boxShadow: "0 4px 15px rgba(0,0,0,0.05)", overflow: "hidden" },
  table: { width: "100%", borderCollapse: "collapse" },
  thead: { backgroundColor: "#2c3e50", color: "white", textAlign: "left" },
  th: { padding: "18px 15px", fontSize: "14px", fontWeight: "600", textTransform: "uppercase" },
  td: { padding: "15px", borderBottom: "1px solid #edf2f7", color: "#4a5568", fontSize: "15px" },
  tr: { backgroundColor: "#ffffff" },
  trStriped: { backgroundColor: "#fcfcfc" },
  badgeMale: { backgroundColor: "#ebf8ff", color: "#2b6cb0", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold" },
  badgeFemale: { backgroundColor: "#fff5f7", color: "#b83280", padding: "4px 10px", borderRadius: "12px", fontSize: "12px", fontWeight: "bold" },
  loader: { textAlign: "center", padding: "50px", color: "#3498db", fontWeight: "bold" },
  errorCard: { backgroundColor: "#fff5f5", color: "#c53030", padding: "15px", borderRadius: "8px", marginBottom: "20px", border: "1px solid #feb2b2" },
  noData: { textAlign: "center", padding: "30px", color: "#a0aec0" }
};