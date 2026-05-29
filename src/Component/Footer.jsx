import React from 'react'
// import cash from '../Asset/cash.svg'
// import mastercard from '../Asset/mastercard.svg'
// import gpay1 from '../Asset/gpay1.svg'
// import paytm from '../Asset/paytm.svg'
// import visa from '../Asset/visa.svg'
// import upi from '../Asset/upi.svg'
// import copyrights from '../Asset/copyrights.svg'
// import copyrighticon from '..//Asset/copyright-icon.svg'

import cash from '../assets/cash.svg';
import mastercard from '../assets/mastercard.svg';
import gpay1 from '../assets/gpay1.svg';
import paytm from '../assets/paytm.svg';
import visa from '../assets/visa.svg';
import upi from  '../assets/upi.svg';
import copyrights from '../assets/copyrights.svg';
import copyrighticon from '../assets/copyright-icon.svg';



function Footer() {
  return (
    <div>
            <div style={{backgroundColor: "#0cb3a9", display:"flex", justifyContent: "space-around", padding: "20px", color: "white", }}>
              <div>
                <h5>Useful Links</h5> <br />
                <p>Blogs</p>
                <p>Contact Us</p>
                <p>Privacy Policy</p>
                <p>Terms & Conditions</p>
                <p>Shipping Policy</p>
                <p>Promo Codes</p>
                <p>Refund Policy</p>
              </div>
        
              <div>
                <h5>Payment Methods</h5>
                <img src={cash} alt="" height={40} width={40} style={{marginRight: "10px"}} />
                <img src={mastercard} alt="" height={40} width={40} style={{marginRight: "10px"}} />
                <img src={gpay1} alt="" height={40} width={40} style={{marginRight: "10px"}} /> 
                <br />
                <img src={paytm} alt="" height={40} width={40} style={{marginRight: "10px"}} />
                <img src={visa} alt="" height={40} width={40} style={{marginRight: "10px"}} />
                <img src={upi} alt="" height={40} width={40} style={{marginRight: "10px"}} />
                
              </div>
        
              <div>
                <h5 style={{paddingBottom:"10px"}}>Address</h5>
                <p>CKR Retail Private Limited - Food Divison, <br /> No: 12, Cavinville, Cenotaph Road, <br /> Teynampet, Chennai - 600018</p>
                </div>
              
              <div>
                <h5>Contact Us</h5>
                <p><i class="fa-regular fa-envelope"></i>support@cksfoods.in</p>
                <p><i class="fa-solid fa-phone"></i>7338999937</p>
              </div>
        
              <div>
                <h5>Follow Us</h5>
                <i class="fa-brands fa-facebook" style={{fontSize:"30px"}}></i>
                <i class="fa-brands fa-instagram" style={{fontSize:"30px", backgroundColor: "white", color:"#0cb3a9", borderRadius: "30px"}}></i>
              </div>
              </div>

              <div style={{ padding: "15px"}}>
                    <h5 style={{ fontSize: "15px"}}><center>Powered by <img src={copyrights} alt="" />         <img src={copyrighticon} alt="" height={20} />  Copyright. All Rights Reserved</center></h5>
              </div>
    </div>
  )
}

export default Footer