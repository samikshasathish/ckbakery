// import img1 from '../Asset/img1.jpeg'
// import flex1 from '../Asset/flex1.jpeg'
// import flex2 from '../Asset/flex2.jpeg'
// import flex3 from '../Asset/flex3.jpeg'
// import flex4 from '../Asset/flex4.jpeg'
// import flex5 from '../Asset/flex5.jpeg'
// import flex6 from '../Asset/flex6.jpeg'
// import flex7 from '../Asset/flex7.jpeg'
// import flex8 from '../Asset/flex8.jpeg'
// import flex9 from '../Asset/flex9.jpeg'
// import flex10 from '../Asset/flex10.jpeg'
// import flex11 from '../Asset/flex11.jpeg'
// import flex12 from '../Asset/flex12.jpg'
// import flex13 from '../Asset/flex13.jpeg'
// import flex14 from '../Asset/flex14.jpeg'
// import flex15 from '../Asset/flex15.jpeg'
// import flex16 from '../Asset/flex16.jpeg'
// import './Home.css';
// import towercake from '../Asset/tower cake.jpeg';
// import christmas from '../Asset/christmas.jpeg';
// import exotic from '../Asset/Exotic cakes.jpeg';
// import blueberry from '../Asset/bluberry.jpeg';
// import coldchocolate from '../Asset/cold chocolate.jpeg';
// import jarcake from '../Asset/jar cake.jpeg';
// import chocotc from '../Asset/choco tower cake.jpeg';
// import chicken from '../Asset/chicken.jpeg';
// import paneer from '../Asset/paneer.jpeg';
// import korean from '../Asset/korean paneer.jpeg';
// import periperi from '../Asset/peri peri.jpeg';
// import Footer from './Footer';
// import Deliverybox from './Deliverybox';


import img1 from '../assets/img1.jpeg';
import flex1 from '../assets/flex1.jpeg';
import flex2 from '../assets/flex2.jpeg';
import flex3 from '../assets/flex3.jpeg';
import flex4 from '../assets/flex4.jpeg';
import flex5 from '../assets/flex5.jpeg';
import flex6 from '../assets/flex6.jpeg';
import flex7 from '../assets/flex7.jpeg';
import flex8 from '../assets/flex8.jpeg';
import flex9 from '../assets/flex9.jpeg';
import flex10 from '../assets/flex10.jpeg';
import flex11 from '../assets/flex11.jpeg';
import flex12 from '../assets/flex12.jpg';
import flex13 from '../assets/flex13.jpeg';
import flex14 from '../assets/flex14.jpeg';
import flex15 from '../assets/flex15.jpeg';
import flex16 from '../assets/flex16.jpeg';
import './Home.css';
import towercake from '../assets/tower cake.jpeg';
import christmas from '../assets/christmas.jpeg';
import exotic from '../assets/Exotic cakes.jpeg';
import blueberry from '../assets/bluberry.jpeg';
import coldchocolate from '../assets/cold chocolate.jpeg';
import jarcake from '../assets/jar cake.jpeg';
import chocotc from '../assets/choco tower cake.jpeg';
import chicken from '../assets/chicken.jpeg';
import paneer from '../assets/paneer.jpeg';
import korean from '../assets/korean paneer.jpeg';
import periperi from '../assets/peri peri.jpeg';
import Footer from './Footer'
// import Deliverybox from './Deliverybox';




function Home() {

    return(
        <div>
            <img style={{margin: "50px 10px 0px 30px", borderRadius:"10px"}} src={img1}  alt="" width={"1200px"}/>
            
        <div style={{backgroundColor: "#a5eae5"}}>
            <br />   
            <div style={{textAlign:"center"}}>
                <h3>ORDER CAKES, DESSERTS & MORE ONLINE</h3>
                <p>Baked Fresh Daily & Premium Ingredients</p>
            </div>
            <br /> <br />

            <div>
                <div id='row1' style={{display:"flex", justifyContent: "space-evenly"}}>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex1} alt="" height={200} width={200} style={{borderRadius: "30px", padding:"10px"}} />
                    <p>Valentine's Day Special</p>
                </div>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex2} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Indian Desi Flavour</p>
                 </div>

                 <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex3} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Exotic Cakes</p>
                </div>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex4} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Chocolate Cakes</p>                    
                </div>
                </div>
                <br /> <br />

                <div id='row1' style={{display:"flex", justifyContent: "space-evenly"}}>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex5} alt="" height={200} width={200} style={{borderRadius: "30px", padding:"10px"}} />
                    <p>Bento & Tier Cakes</p>
                </div>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex6} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p> Special Plumcakes (10% OFF)</p>
                 </div>

                 <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex7} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Timeless Cake Flavours</p>
                </div>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex8} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Fruit Delight Flavours</p>                    
                </div>
                </div>
                <br /> <br />

                <div id='row1' style={{display:"flex", justifyContent: "space-evenly"}}>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex9} alt="" height={200} width={200} style={{borderRadius: "30px", padding:"10px"}} />
                    <p>Desserts @ 99</p>
                </div>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex10} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Fresh from Bakery</p>
                 </div>

                 <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex11} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Sandwiches</p>
                </div>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex12} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Pizza, Burgers & Fries</p>                    
                </div>
                </div>
                <br /> <br />

                <div id='row2' style={{display:"flex", justifyContent: "space-evenly"}}>
                    
                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex13} alt="" height={200} width={200} style={{borderRadius: "30px", padding:"10px"}} />
                    <p>Pastries</p>
                </div>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex14} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Shakes</p>
                 </div>

                 <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex15} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Breads & Tea Cakes</p>
                </div>

                <div style={{height: "270px", width: "220px", borderRadius: "20px"}}>
                    <img src={flex16} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Celebration Add Ons</p>                    
                </div>
                </div>
                </div>

            <marquee id="marquee">
                <img src={towercake} alt="" height={300} width={500} style={{marginLeft:"50px"}}  />
                <img src={christmas} alt="" height={300} width={500}  />
                <img src={exotic} alt="" height={300} width={500}  />
            </marquee>

            <div>
                 <h2><center>HAND PICKED JUST FOR YOU!</center></h2>
                 <p><center>Most Loved Best Sellers</center></p>
            </div>
            
            <marquee behavior="" direction="left">
            <div id='gh' style={{display:"flex", justifyContent:"space-evenly"}} >
               
                
                <div style={{height: "300px", width: "220px", borderRadius: "20px", backgroundColor:"#fff"}}>
                    <img src={blueberry} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Blueberry Tresleches</p>
                   <div id='tt'>
                     <p>₹120</p>
                    <button>View</button>
                   </div>
                 </div>

                 <div style={{height: "300px", width: "220px", borderRadius: "20px", backgroundColor:"#fff"}}>
                    <img src={coldchocolate} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Cold Chocolate Tresleches</p>
                    <div id='tt'>
                     <p>₹120</p>
                    <button>View</button>
                   </div>
                 </div>

                 <div style={{height: "300px", width: "220px", borderRadius: "20px", backgroundColor:"#fff"}}>
                    <img src={jarcake} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Milk Truffle Jar Cake</p>
                      <div id='tt'>
                     <p>₹120</p>
                    <button>View</button>
                   </div>
                 </div>

                 <div style={{height: "300px", width: "220px", borderRadius: "20px", backgroundColor:"#fff"}}>
                    <img src={chocotc} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Chocolate Tower Cake [2.4Kg]</p>
                     <div id='tt'>
                     <p>₹120</p>
                    <button>View</button>
                   </div>
                 </div>

                 <div style={{height: "300px", width: "220px", borderRadius: "20px", backgroundColor:"#fff"}}>
                    <img src={chicken} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Korean Chicken Panini</p>
                    <div id='tt'>
                     <p>₹120</p>
                    <button>View</button>
                   </div>
                 </div>

                <div style={{height: "300px", width: "220px", borderRadius: "20px", backgroundColor:"#fff"}}>
                    <img src={korean} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Korean paneer Panini</p>
                     <div id='tt'>
                     <p>₹120</p>
                    <button>View</button>
                   </div>
                </div>

                <div style={{height: "300px", width: "220px", borderRadius: "20px", backgroundColor:"#fff"}}>
                    <img src={periperi} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    <p>Peri Peri Paneer Sandwich</p>
                      <div id='tt'>
                     <p>₹120</p>
                    <button>View</button>
                   </div>
                 </div>

                   <div style={{height: "300px", width: "220px", borderRadius: "20px", backgroundColor:"#fff"}}>
                    <img src={paneer} alt="" height={200} width={200} style={{borderRadius: "30px", padding: "10px"}}  />
                    
                    <p>Peri Peri Paneer Sandwich</p>
                    <div id='tt'>
                     <p>₹120</p>
                    <button>View</button>
                   </div>
                    
                       <button style={{textAlign:"right"}}>View</button>
                    
 
                 </div>
            </div>
        </marquee>

        
  {/* <Deliverybox/> */}

            </div>
            
            {/* <div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
     <img src={towercake} className='d-block w-10 h-10' alt="" />
    </div>
    <div class="carousel-item">
           <img src={christmas} className='d-block w-10 h-10' alt="" />

    </div>
    <div class="carousel-item">
           <img src={exotic} className='d-block w-10 h-10' alt="" />

    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
               </div> */}

              

            

               

<Footer/>
        </div>
    )
}
import Deliverybox from './Deliverybox';


export default Home