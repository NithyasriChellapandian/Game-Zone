import React, { useState } from "react";

const styles = {
  input: {
    padding: "8px",
    margin: "5px 0",
    width: "220px",
    borderRadius: "5px",
    border: "1px solid #ccc"
  },
  
  form: {
    display: "flex",
    flexDirection: "column",
    maxWidth: "300px"
  }
};

function Reg() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    dob: "",
    email: "",
    password: "",
    phone: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Registered: ${form.firstName} ${form.lastName}`);
  };

  return (
    <div style={{ padding: "20px" }}>
      <center>
      <h2>Register</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input type="text" name="firstName" placeholder="First Name" onChange={handleChange} style={styles.input} required />
        <input type="text" name="lastName" placeholder="Last Name" onChange={handleChange} style={styles.input} required />
        <input type="date" name="dob" onChange={handleChange} style={styles.input} required />
        <input type="email" name="email" placeholder="Email" onChange={handleChange} style={styles.input} required />
        <input type="password" name="password" placeholder="Current Password" onChange={handleChange} style={styles.input} required />
        <input type="tel" name="phone" placeholder="Phone No" onChange={handleChange} style={styles.input} required />
        <div><button onClick type="submit" >Submit</button></div>
      </form>
      </center>
    </div>
  );
}

export default Reg;
