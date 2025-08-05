import React, { useState } from "react";

export default function EmployeeForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    address: "",
    doj: "",
  });

  const [photo, setPhoto] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setPhoto(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }
    data.append("photo", photo);

    try {
      const res = await fetch("http://localhost:8080/api/employees", {
        method: "POST",
        body: data,
      });

      if (res.ok) {
        alert("Employee added successfully!");
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          dob: "",
          gender: "",
          address: "",
          doj: "",
        });
        setPhoto(null);
      } else {
        alert("Failed to add employee");
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          input, select, textarea {
            padding: 10px;
            border: 1px solid #ccc;
            border-radius: 6px;
            font-size: 14px;
            outline: none;
            transition: border 0.3s ease;
          }
          input:focus, select:focus, textarea:focus {
            border-color: #007bff;
          }
          button {
            background-color: #007bff;
            color: #fff;
            padding: 12px;
            border: none;
            border-radius: 6px;
            font-size: 16px;
            cursor: pointer;
            transition: background-color 0.3s ease;
          }
          button:hover {
            background-color: #0056b3;
          }
        `}
      </style>
      <h2 style={styles.title}>Add Employee</h2>
      <form
        onSubmit={handleSubmit}
        style={styles.form}
        encType="multipart/form-data"
      >
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          required
          onChange={handleChange}
          value={formData.firstName}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          required
          onChange={handleChange}
          value={formData.lastName}
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          onChange={handleChange}
          value={formData.email}
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          required
          pattern="[0-9]{10}"
          onChange={handleChange}
          value={formData.phone}
        />
        <input
          type="date"
          name="dob"
          required
          onChange={handleChange}
          value={formData.dob}
        />
        <select
          name="gender"
          required
          onChange={handleChange}
          value={formData.gender}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
        <textarea
          name="address"
          placeholder="Address"
          rows={3}
          required
          onChange={handleChange}
          value={formData.address}
        ></textarea>
        <input
          type="date"
          name="doj"
          required
          onChange={handleChange}
          value={formData.doj}
        />
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          required
        />
        <button type="submit">Add Employee</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "550px",
    margin: "40px auto",
    padding: "30px",
    background: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 0 15px rgba(0, 0, 0, 0.1)",
    fontFamily: "Segoe UI, sans-serif",
    animation: "fadeInUp 0.6s ease-out",
  },
  title: {
    textAlign: "center",
    fontSize: "24px",
    marginBottom: "25px",
    color: "#333",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
};
