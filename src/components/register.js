import { useState } from "react";

export default function Register({ switchToLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify({ username, password }));
    alert("✅ Registered Successfully! Now Login.");
    switchToLogin(); // يوديه لصفحة تسجيل الدخول
  };

  return (
    <div className="auth">
      <h2 style={{color:"blue"}}>Register</h2>
      <form onSubmit={handleRegister}>
        <input 
          type="text" 
          placeholder="Username"
          value={username}
          onChange={(e)=>setUsername(e.target.value)}
          required
        />
        <input 
          type="password" 
          placeholder="Password"
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          required
        />
        <button type="submit" >Register</button>
      </form>
      <p>Already have an account? <span onClick={switchToLogin} style={{color:"blue",cursor:"pointer"}}>Login</span></p>
    </div>
  );
}
