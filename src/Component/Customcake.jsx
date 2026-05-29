import React from 'react'
import Footer from './Footer'

function Customecake() {
  return (


<div>

<div style={{display: "flex", justifyContent: "space-evenly"}}>
  <form>
    <label >Name</label> <br />
    <input type="text" /> <br />

    <label>Occasion</label> <br />
    <input type="text" style={{width:"200px"}}/>
  </form>

  <form>
    <label>Phone Number</label> <br />
    <input type="text"/> <br />

    <label>Event Date</label> <br />
    <input type="text" />
  </form>


  </div>



<button style={{padding:"10px 35px", marginLeft:"45%",backgroundColor:"#0cb3a9", color:"white", borderRadius:"3px", borderColor:"#0cb3a9"}}> <b>Submit</b></button>
<br /> <br />

<Footer/>



</div>
  )
}

export default Customecake