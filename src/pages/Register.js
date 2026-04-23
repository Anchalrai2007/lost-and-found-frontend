import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = process.env.REACT_APP_API;

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const navigate = useNavigate();

  const register = async () => {
    if (!form.name || !form.email || !form.password)
      return alert("All fields required");

    try {
      await axios.post(API + "/register", form);
      alert("Registered");
      navigate("/login");
    } catch (err) {
        console.log(err);
        alert(err.response?.data?.msg || err.message);
      }
  };

  return (
    <div className="container mt-5">
      <h2>Register</h2>

      <input className="form-control my-2" placeholder="Name"
        onChange={(e)=>setForm({...form, name:e.target.value})} />

      <input className="form-control my-2" placeholder="Email"
        onChange={(e)=>setForm({...form, email:e.target.value})} />

      <input type="password" className="form-control my-2" placeholder="Password"
        onChange={(e)=>setForm({...form, password:e.target.value})} />

      <button className="btn btn-primary" onClick={register}>Register</button>

      <p className="mt-2">
        Already have account? <a href="/login">Login</a>
      </p>
    </div>
  );
}