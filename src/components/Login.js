import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function Login() {
    
  const [user, setUser] = useState({ email: "alex123@gmail.com", password: "alex123" });
  const navigate = useNavigate();
  //debugger;
  const login = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/users/login", user);
      localStorage.setItem("token", res.data);
      navigate("/dashboard");
    } catch {
      alert("Login Failed");
    }
  };

  return (
    <form onSubmit={login}>
      <h2>Login</h2>
      <input placeholder="Email" onChange={(e) => setUser({...user, email: e.target.value})} />
      <input type="password" placeholder="Password" onChange={(e) => setUser({...user, password: e.target.value})} />
      <button>Login</button>
    </form>
  );
}

export default Login;