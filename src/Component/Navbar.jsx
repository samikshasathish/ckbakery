import React from 'react'
import logo from '../assets/logoooooo.png'
import { Link } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <div style={{display:"flex", justifyContent:"space-between",margin:"0px 0px", padding:"0px, 10px", backgroundColor: "#0cb3a9", height: "80px", boxShadow: "rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 0.3) 0px 8px 16px -8px"}}>
        <div>
            <img  style={{borderRadius: "50%",height:"50px",width:"170px",margin:"20px 0px 15px 30px"}} src={logo} alt="logo" />

        </div>

        <div >
            <ul id='navlist' style={{paddingRight:"30px", marginTop:"25px"}} >
                <span> <Link to  = "/">Home</Link></span>
              <span><Link to = "/StoreLocator">Store Locator</Link></span>
              <span><Link to = "/Franchiseenquiry">Franchise Enquiry</Link></span>
              <span><Link to = "/Products">Products</Link></span>
              <span><Link to = "/Ourstory">Our Story</Link></span>
              <span><Link to = "/Customcake">Custom Cake</Link></span>
              </ul>
        </div>

        <div style={{marginTop: "10px"}}>
            <Link to = "/Login" style={{color:"white"}}>Login</Link>
        </div>


    </div>
  )
}

export default Navbar