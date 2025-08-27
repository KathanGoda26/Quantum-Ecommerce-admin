import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [admin, setAdmin] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setAdmin({ ...admin, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!admin.email || !admin.password) {
      toast.error("All fields are required");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/admin/login", admin);
      localStorage.setItem("is_admin_logged_in", true);
      toast.success("Admin login successful");
      navigate("/admin/dashboard");
    } catch (err) {
      toast.error(err.response?.data?.message || "Admin login failed");
    }
  };

  return (
    <div style={styles.adminLoginContainer}>
      <form style={styles.adminLoginForm} onSubmit={handleSubmit}>
        <h2 style={styles.adminLoginTitle}>Admin Login</h2>

        <input
          type="email"
          name="email"
          placeholder="Admin Email"
          value={admin.email}
          onChange={handleChange}
          style={styles.adminInput}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={admin.password}
          onChange={handleChange}
          style={styles.adminInput}
        />

        <button type="submit" style={styles.adminLoginButton}>
          Login
        </button>
      </form>
    </div>
  );
};

export default AdminLogin;

const styles = {
  adminLoginContainer: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    background: "#f1f5f9",
  },
  adminLoginForm: {
    background: "#fff",
    padding: "24px 20px",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.06)",
    width: "100%",
    maxWidth: "340px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },
  adminLoginTitle: {
    textAlign: "center",
    marginBottom: "10px",
    color: "#111827",
  },
  errorText: {
    color: "red",
    fontSize: "14px",
    marginBottom: "10px",
    textAlign: "center",
  },
  adminInput: {
    padding: "12px 16px",
    border: "1px solid #eee",
    borderRadius: "4px",
    fontSize: "14px",
  },
  adminLoginButton: {
    width: "100%",
    padding: "12px 16px",
    border: "none",
    borderRadius: "4px",
    background: "#6366f1",
    color: "#fff",
    fontSize: "14px",
    cursor: "pointer",
    transition: "background 0.3s",
  },
};
