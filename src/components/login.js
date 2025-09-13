import { useState } from "react";

export default function Login({ setIsLoggedIn, switchToRegister }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser && savedUser.username === username && savedUser.password === password) {
      setIsLoggedIn(true);
    } else {
      setError("❌ Wrong username or password");
    }
  };

  return (
    <div className="auth">
      <h2 style={{color:"blue"}}>Login</h2>
      <form onSubmit={handleLogin}>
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
        <button type="submit" >Login</button>
      </form>
      {error && <p style={{color:"red"}}>{error}</p>}
      <p>Don't have an account? <span onClick={switchToRegister} style={{color:"blue",cursor:"pointer"}}>Register</span></p>
    </div>
  );
}
