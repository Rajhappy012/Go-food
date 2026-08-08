// src/screens/CommunityHome.js
import React from "react";

const CommunityHome = () => {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>🌍 Community Dashboard</h2>

        <div style={styles.formGroup}>
          <label style={styles.label}>Date Food Prepared:</label>
          <input type="date" style={styles.input} />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Quantity:</label>
          <input type="number" style={styles.input} />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Upload Photos:</label>
          <input type="file" multiple style={styles.fileInput} />
        </div>

        <button style={styles.button}>Submit</button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f3f4f6",
  },
  card: {
    background: "#fff",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    width: "400px",
    textAlign: "center",
  },
  title: {
    marginBottom: "20px",
    fontSize: "22px",
    fontWeight: "bold",
    color: "#333",
  },
  formGroup: {
    marginBottom: "15px",
    textAlign: "left",
  },
  label: {
    display: "block",
    marginBottom: "6px",
    fontWeight: "500",
    color: "#444",
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "14px",
  },
  fileInput: {
    width: "100%",
    fontSize: "14px",
  },
  button: {
    marginTop: "15px",
    width: "100%",
    padding: "12px",
    background: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "8px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default CommunityHome;
