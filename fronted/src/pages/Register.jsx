// import { useState } from "react";
// import axios from "axios";

// export default function Register() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const submit = async () => {
//     await axios.post("http://localhost:8080/register", {
//       email,
//       password,
//     });

//     alert("Registered");
//   };

//   return (
//     <div className="container">
//       <h2 style={{ textAlign: "center" }}>Register</h2>

//       <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <input placeholder="Password" onChange={(e) => setPassword(e.target.value)} />

//       <button onClick={submit}>Register</button>
//     </div>
//   );
// }




// import { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom"; // 1. Import Navigate

// export default function Register() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const navigate = useNavigate(); // 2. Initialize

//   const handleRegister = async () => {
//     try {
//       const res = await axios.post("http://localhost:8080/register", {
//         email,
//         password,
//       });

//       alert("Registration Successful!");
      
//       // 3. Automatically go to Login page
//       navigate("/login"); 
      
//     } catch (err) {
//       alert(err.response?.data?.error || "Registration Failed");
//     }
//   };

//   return (
//     <div className="container">
//       <h2>Register</h2>
//       <input type="email" placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
//       <input type="password" placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
//       <button onClick={handleRegister}>Register</button>
//     </div>
//   );
// }




import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: "", last_name: "", email: "", password: "",
    university_name: "", gender: "Male", year_joined: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8080/register", formData);
      alert(res.data.message);
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Registration failed");
    }
  };

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "8px" }}>
      <h2 style={{ textAlign: "center" }}>Teacher Registration</h2>
      <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <input name="first_name" placeholder="First Name" onChange={handleChange} required />
        <input name="last_name" placeholder="Last Name" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <input name="university_name" placeholder="University Name" onChange={handleChange} required />
        <select name="gender" onChange={handleChange}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <input name="year_joined" type="number" placeholder="Year Joined" onChange={handleChange} required />
        <button type="submit" style={{ padding: "10px", backgroundColor: "#007bff", color: "white", border: "none", cursor: "pointer" }}>
          Submit Registration
        </button>
      </form>
    </div>
  );
}