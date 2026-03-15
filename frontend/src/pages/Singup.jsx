import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/Auth.css"; // adjust relative path from Customize.jsx
import axios from "axios";
import { userDataContext } from "../context/UserContext.jsx";


function Signup() {
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const { serverUrl,useData,setUserData  } = useContext(userDataContext);
  const [err,setErr] = useState("");
  const navigate = useNavigate(); 

  const handelSignUp = async(e) =>{
    e.preventDefault()
    try{
      let result = await axios.post(`${serverUrl}/api/auth/signup`,{
        name,email,password
      },{withCredentials:true});
      setUserData(result.data)
       navigate("/");
      setErr("");
    }catch(error){
      console.log(error);
      setErr(error.response.data.message)
    }
  }

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={ handelSignUp }>
        <h2>Sign Up</h2>

        <label style={{ fontWeight: "bold", display: "block", marginBottom: "8px" }}>
          Full Name
        </label>
        <input type="text" placeholder="Name" required onChange={(e)=>setName(e.target.value)}/>
        <br /><br />

        <label style={{ fontWeight: "bold", display: "block", marginBottom: "8px" }}>
          Email
        </label>
        <input type="email" placeholder="Email" onChange={(e)=>setEmail(e.target.value)}/>
        <br /><br />

        <label style={{ fontWeight: "bold", display: "block", marginBottom: "8px" }}>
          Password
        </label>
        <input type="password" placeholder="Password" onChange={(e)=>setPassword(e.target.value)} />
        <br /><br />

        <button>Sign Up</button>
       {err.length > 0 && (
  <p style={{ color: "red", fontSize: "14px" }}>
    {err}
  </p>
)}


        {/* 👇 Already have account */}
        <p style={{ marginTop: "15px" }}>
          Already have an account?{" "}
          <Link to="/signin" style={{ color: "blue", fontWeight: "bold" }}>
            Signin
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Signup;
