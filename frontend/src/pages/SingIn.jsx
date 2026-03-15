import React, { useState, useContext } from "react";
import "../styles/Auth.css"; // adjust relative path from Customize.jsx
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { userDataContext } from "../context/UserContext.jsx";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const { serverUrl,useData,setUserData } = useContext(userDataContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await axios.post(
        `${serverUrl}/api/auth/signin`,
        { email, password },
        { withCredentials: true }
      );
      setUserData(result.data)
      console.log(result.data);
      setErr(""); 
       navigate("/");
    } catch (error) {
      console.log(error);
      setUserData(null)
      // show error message in red
      setErr(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>Sign In</h2>

        <label style={{ fontWeight: "bold", display: "block", marginBottom: "8px" }}>
          Email
        </label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <br /><br />

        <label style={{ fontWeight: "bold", display: "block", marginBottom: "8px" }}>
          Password
        </label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <br /><br />

        <button type="submit">Sign In</button>

        {/* Error message */}
        {err.length > 0 && (
          <p style={{ color: "red", fontSize: "14px", marginTop: "10px" }}>
            {err}
          </p>
        )}

        {/* Already have account / Signup link */}
        <p style={{ marginTop: "15px" }}>
          Don't have an account?{" "}
          <Link to="/signup" style={{ color: "blue", fontWeight: "bold" }}>
            Signup
          </Link>
        </p>
      </form>
    </div>
  );
}

export default SignIn;
