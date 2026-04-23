import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = process.env.REACT_APP_API;

export default function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const login = async () => {
    try {
      const res = await axios.post(API + "/login", data);
      localStorage.setItem("token", res.data.token);
      navigate("/dashboard");
    } catch {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="container mt-5">
      <h2>Login</h2>

      <input className="form-control my-2" placeholder="Email"
        onChange={(e)=>setData({...data, email:e.target.value})} />

      <input type="password" className="form-control my-2" placeholder="Password"
        onChange={(e)=>setData({...data, password:e.target.value})} />

      <button className="btn btn-success" onClick={login}>Login</button>
    </div>
  );
}