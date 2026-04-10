import "./formComponent.css";
import React, { useState } from "react";

function FormComponent() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [data, setData] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name === "" || email === "") {
      setError("All fields are required!");
      return;
    }

    if (!email.includes("@")) {
      setError("Invalid email format!");
      return;
    }

    setError("");
    setData({ name, email });

    setName("");
    setEmail("");
  };

  return (
  <div className="container">
    <div className="form-box">
      <h2>User Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>

      {error && <p className="error">{error}</p>}

      {data && (
        <div className="result">
          <h3>Submitted Data:</h3>
          <p><strong>Name:</strong> {data.name}</p>
          <p><strong>Email:</strong> {data.email}</p>
        </div>
      )}
    </div>
  </div>
);
}

export default FormComponent;