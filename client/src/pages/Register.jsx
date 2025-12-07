import React, { useState, useContext } from "react";
import styled from "styled-components";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Box = styled.div`
  max-width:420px;margin:80px auto;padding:28px;border-radius:10px;background:rgba(255,255,255,0.02);
`;
const Input = styled.input`
  width:100%;padding:10px;margin-bottom:12px;border-radius:6px;background:#0b0b0b;border:1px solid rgba(255,255,255,0.03);color:inherit;
`;
const Button = styled.button`
  width:100%;padding:12px;border-radius:8px;background:${({theme})=>theme.colors.primary};border:none;color:#fff;cursor:pointer;font-weight:600;
`;

export default function Register(){
  const [data, setData] = useState({ username:"", email:"", password:"" });
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e)=> setData({...data, [e.target.name]: e.target.value});

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register({ username: data.username, email: data.email, password: data.password });
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <Box>
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit}>
        <Input name="username" placeholder="Username" value={data.username} onChange={handleChange} required />
        <Input name="email" type="email" placeholder="Email" value={data.email} onChange={handleChange} required />
        <Input name="password" type="password" placeholder="Password" value={data.password} onChange={handleChange} required />
        <Button type="submit">Create account</Button>
      </form>
      <div style={{marginTop:12,color:'#aaa'}}>Have an account? <Link to="/login">Log in</Link></div>
    </Box>
  );
}
