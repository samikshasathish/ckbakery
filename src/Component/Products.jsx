import React from 'react'
import './Products.css'
import flex1 from '../assets/flex1.jpeg'
import flex2 from '../assets/flex2.jpeg'
import flex3 from '../assets/flex3.jpeg'
import flex4 from '../assets/flex4.jpeg'
import flex5 from '../assets/flex5.jpeg'
import flex6 from '../assets/flex6.jpeg'
import flex7 from '../assets/flex7.jpeg'
import flex8 from '../assets/flex8.jpeg'
import flex9 from '../assets/flex9.jpeg'
import flex10 from '../assets/flex10.jpeg'
import flex11 from '../assets/flex11.jpeg'
import flex12 from '../assets/flex12.jpg'
import flex13 from '../assets/flex13.jpeg'
import flex14 from '../assets/flex14.jpeg'
import flex15 from '../assets/flex15.jpeg'
import flex16 from '../assets/flex16.jpeg'
import jarcake from '../assets/jar cake.jpeg'
// import copyrights from '../assets/copyrights.svg'
// import copyrighticon from '../assets/copyright-icon.svg'

import Footer from './Footer'


function Products() {
  return (
    <div>

      <div style={{backgroundColor:"#eef1f1", height: "900px"}} >
        <h1><center>Our Products</center></h1> 

         <div >
           <div id='row1' style={{display:"flex", justifyContent: "space-evenly", }}>
            <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
              <img src={flex1} alt="" height={150} width={150} style={{borderRadius: "30px", padding:"10px"}} />
              <p>Valentine's Day Special</p>
            </div>
        
            <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
              <img src={flex2} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
              <p>Indian Desi Flavour</p>
            </div>
            
            <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
                <img src={flex3} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
                <p>Exotic Cakes</p>
            </div>
            
            <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
                <img src={flex4} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
                <p>Chocolate Cakes</p>                    
            </div>

            <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
                <img src={flex5} alt="" height={150} width={150} style={{borderRadius: "30px", padding:"10px"}} />
                <p>Bento & Tier Cakes</p>
            </div>
            
            <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
                <img src={flex6} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
                <p> Special Plumcakes</p>
            </div>
          </div>

          <br /> <br />
          <div id='row1' style={{display:"flex", justifyContent: "space-evenly"}}>
            <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
              <img src={flex7} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
              <p>Timeless Cake Flavours</p>
            </div>
            
          <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
            <img src={flex8} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
            <p>Fruit Delight Flavours</p>                    
          </div>
          
          <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
            <img src={flex9} alt="" height={150} width={150} style={{borderRadius: "30px", padding:"10px"}} />
            <p>Desserts @ 99</p>
          </div>
          
          <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
            <img src={flex10} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
            <p>Fresh from Bakery</p>
          </div>
          
          <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
            <img src={flex11} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
            <p>Sandwiches</p>
          </div>
          <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
             <img src={flex12} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
             <p>Pizza, Burgers & Fries</p>                    
          </div>
        </div>
        <br /> <br />

        <div id='row1' style={{display:"flex", justifyContent: "space-evenly"}}>
          
                            
        <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
          <img src={flex13} alt="" height={150} width={150} style={{borderRadius: "30px", padding:"10px"}} />
          <p>Pastries</p>
        </div>
        
        <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
          <img src={flex14} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
          <p>Shakes</p>
        </div>
        
        <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
          <img src={flex15} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
          <p>Breads & Tea Cakes</p>
        </div>
        
        <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
          <img src={flex16} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
          <p>Celebration Add Ons</p>                    
        </div>

         <div style={{height: "190px", width: "171px", borderRadius: "20px"}}>
          <img src={jarcake} alt="" height={150} width={150} style={{borderRadius: "30px", padding: "10px"}}  />
          <p>Choco Truffle Jar Cake</p>                    
        </div>
      </div>

      </div>

      <div id='footer' style={{marginTop:"20px"}}>
        <Footer/>
       </div>


    </div>

    </div>
  )
}

export default Products