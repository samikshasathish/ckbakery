import React from 'react'
import './Storelocator.css'
import logo1 from '../assets/logo1.jpg'
import Footer from './Footer'

function Storelocator() {
  return (
    <div style={{backgroundColor:"#eef1f1"}}>
      <div id='box'>
        <h2 style={{fontSize:"30px"}}><b>Find CK's Bakery | Buy 1Kg & Get 1Kg Free stores near you</b></h2>
        <h5>CK's Bakery | Buy 1Kg & Get 1Kg Free has 27+ restaurants across India </h5> <br />
      <div style={{display:"flex", justifyContent:"center"}}>        <button><i class="fa-solid fa-location-arrow"></i>Use my Current Location </button> <div>OR</div> <div><input type="text" /> <input type="text" /></div>
</div>
      
      </div>
      
      <div style={{backgroundColor:"#eef1f1"}}>
      <div id='button'>
        <button style={{marginLeft:"15px"}}>Order Type</button>
        <button>Veg Only</button>
        <button>Open Now</button>
        <button>Newly Open</button>
        <button>Reservation</button>
        <button>Direct Pay</button>
        <button style={{marginLeft:"30%"}}>Sort By:</button>
      </div>
      <br />
      <i style={{paddingLeft:"10px"}} class="fa-solid fa-magnifying-glass"></i>  <span style={{paddingLeft:"10px"}}>28 Results found</span>
      <br /> <br />


      <div style={{display:"flex", justifyContent:"space-evenly"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Vinayagapuram Kolathur, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Jayanagar, Bengaluru</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

        <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Ambattur, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Mannivakkam, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Mudichur, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Ayyapakkam, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Gopalapuram, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Minijur, Chennai </span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Valasaravakkam, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>West Mambalam, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Tkm Road Melamaiyur, Chengalpattu</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Ponneri, Tiruvallur</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Egmore, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Pammal, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Neelankarai, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Ramapuram, Chennai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Lenin Street, Pondicherry</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Semmandalam, Cuddalore</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>
      
      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Jawaharlal Nehru Street, Villupuram</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Anna Nagar Housing Board, Madurai</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>
      
      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Alladi Pillaiyar Koil Street, Kanchipuram</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Tennur, Trichy</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Kovaipudur, Coimbatore</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Sundarapuram, Coimbatore</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Sai Baba Colony, Coimbatore</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Palladam, Tiruppur</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <div style={{display:"flex", justifyContent:"space-evenly", marginTop:"20px"}}>
        <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Pn Pudur, Coimbatore</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>

          <div style={{height:"200px", width:"570px",backgroundColor:"white", padding:"10px", borderRadius:"10px"}}>
          <img src={logo1} alt="" height={50} width={50} style={{borderRadius:"5px", marginBottom:"10px"}} /> <span style={{fontSize:"20px"}}><b>CK's Bakery</b></span> 
          <br />
          <i style={{marginBottom:"10px"}} class="fa-solid fa-location-arrow"></i> <span>Ondipudur, Coimbatore</span> <br />
          <i class="fa-regular fa-alarm-clock"></i> <span><b>Open from</b>12:00 AM to 11:59 PM</span>
          <button style={{width:"100%", backgroundColor:"#0cb3a9", color:"white", marginTop:"15px", padding:"5px 15px", borderRadius:"10px", borderColor:"#0cb3a9"}}> <b>Order Online</b></button>
        </div>
      </div>

      <br /> <br />

      <Footer/>
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      
      </div>
  </div>
  )
}

export default Storelocator