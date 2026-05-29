import React, { useState } from 'react'
import Footer from './Footer';

function Franchiseenquiry() {

  const[name,setname] = useState("");
  const[number, setnumber] = useState("");

  const handlechange = (e) => {
    e.preventDefault();
    if(name === "Samiksha" && number === "9842316699"){
      document.write("logged in")
    } else {
      document.write("Please fill out this fiels")
    }
  }
  return (
    <div>
      <div style={{boxShadow: "rgba(0, 0, 0, 0.35) 0px 5px 15px", height:"800px", width:"600px", marginLeft:"340px", marginTop: "50px", borderRadius: "20px"}}>
        <div style={{backgroundColor: "#EDF8F2", textAlign:"center", padding: "10px"}}>
          <h2>CK's Bakery Franchise Enquiry Form</h2>
          <p style={{color: "#848484"}}>Join Tamil Nadu's Fastest Growing Bakery Chain ???? 2M Cakes Served! <br /> Apply Now</p>
        </div>
<br /> 
        <div style={{padding:"20px"}} >
          <h4><b>Enter basic information</b></h4>
        <p style={{color: "#848484"}}>Please fill out this form.</p>

        <form action="" onSubmit={handlechange}></form>

        <p>Name <span style={{color: "red"}}>*</span></p>
        <input type="text" name="" id=""value={name} onChange={(e) => setname(e.target.value)} 
        style={{width:"97%",padding:"10px"}} />

        <p>Contact Number <span  style={{color: "red"}}>*</span></p>
        <input type="text" name="" id="" value={number} onChange={(e) => setnumber(e.target.value)} 
        style={{width: "97%", padding: "10px"}}/>

        <p>Email</p>
        <input type="text" name="" id="" style={{width: "97%", padding: "10px"}} />

        <p>Age</p>
        <input type="text" name="" id="" style={{width: "97%", padding: "10px"}} />

        <p>3 preferred locations you have for store opening ?</p>
        <input type="text" name="" id=""  style={{width: "97%", padding: "10px"}}/>

        <p>When do you plan to open the store ?<span  style={{color: "red"}}>*</span></p>
        <p>Are you Investing your own money or from loans ?</p>
        <input type="text" name="" id=""  style={{width: "97%", padding: "10px"}}/>
        <br /> <br />

        <button style={{backgroundColor:"#0cb3a9", color:"white", padding: "10px 20px", borderRadius: "5px", borderColor: "#0cb3a9", marginLeft: "200px" }}> <b>Submit Details</b></button>
        </div>
        
      </div>
      <br /> 

      <Footer/>
    </div>
  )
}

export default Franchiseenquiry;