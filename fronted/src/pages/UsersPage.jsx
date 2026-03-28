import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";

export default function UsersPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await axios.get("http://localhost:8080/users", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users", err);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div style={styles.page}>
      <Navbar />
      <div style={styles.container}>
        <h2 style={styles.title}>System Users</h2>
        <div style={styles.grid}>
          {users.map((user) => (
            <div key={user.id} style={styles.userCard}>
              <div style={styles.avatar}>{user.first_name[0]}{user.last_name[0]}</div>
              <h4>{user.first_name} {user.last_name}</h4>
              <p>{user.email}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: { backgroundColor: "#f4f7f6", minHeight: "100vh" },
  container: { padding: "40px" },
  title: { marginBottom: "20px" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px" },
  userCard: { backgroundColor: "white", padding: "20px", borderRadius: "10px", textAlign: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" },
  avatar: { width: "50px", height: "50px", backgroundColor: "#3498db", color: "white", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px", fontWeight: "bold" }
};