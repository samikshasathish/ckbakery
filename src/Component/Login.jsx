import React, { useState } from 'react'

function Login() {
  const[username,setusername] = useState("");
  const[password, setpassword] = useState("");

  const handle = (e) => {
    e.preventDefault();

    if(username === "Samiksha" && password === "2005") {
      alert("Welcome to the ")
      
    } else {
      alert("Invalid username or password")
    }
    setusername("")
    setpassword("")
  };
  return (
    <div style={{backgroundColor:"#0cb3a9", borderRadius:"50px" , textAlign:"center", margin:"40px",padding:"30px"}}>
      <div>
        <h3>Sign in to your account</h3>

        <form action="" onSubmit={handle}>
        <input type="text" name="" id="" placeholder ="Enter username" value={username}
        onChange={(e) => setusername(e.target.value)} style={{padding: "10px", borderRadius:"10px", width:"20%"}} />

        <br />
        <br />
        <input type="number" name="" id="" placeholder="Enter password" value={password}
        onChange={(e)=> setpassword(e.target.value)} style={{padding: "10px", borderRadius:"10px", width:"20%"}} />

<br /> <br />

        <button style={{width:"10%", borderRadius:"10px", padding:"15px", backgroundColor:""}}> <b>Send OTP</b></button>
        </form>
      </div>
    </div>
  )
}

export default Login;