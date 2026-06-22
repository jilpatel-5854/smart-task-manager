import React, { useState } from "react";
import axios from "axios";

function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {
    try {
      await axios.post("http://localhost:5000/api/users/signup", {
        name,
        email,
        password
      });

      alert("Signup Successful");
    } catch (err) {
      alert("Error in Signup");
    }
  };

  return (
    <div>
      <h2>Signup</h2>

      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <br />

      <input placeholder="Email" onChange={(e) => setEmail(e.target.value)} />
      <br />

      <input placeholder="Password" onChange={(e) => setPassword(e.target.value)} />
      <br />

      <button onClick={handleSignup}>Signup</button>
    </div>
  );
}

export default Signup;