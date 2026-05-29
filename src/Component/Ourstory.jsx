import React from 'react';
import ourstory1 from '../assets/our story.jpeg'
import './Ourstory.css';
import Footer from './Footer';

function Ourstory() {
  return (
    <div>
      <h4 style={{padding: "20px", fontSize: "30px"}}><center>Our Story</center></h4>


      <div id='one' style={{display: "flex", justifyContent:"space-evenly"}}>
        <div style={{textAlign:"justify", fontWeight: 400, fontSize: "18px"}}>
          <h4>Rooted in Passion, Baked with Purpose</h4> <br /> <br />
          <p>CK's Bakery began its journey in 2015 with a single mission-to bring high-quality, <br /> freshly baked products to every neighbourhood at affordable prices. Founded by Mr. <br /> Manuranjith Ranganathan, the brand took shape with a vision to redefine the Indian <br /> bakery experience by focusing on consistency, hygiene, and irresistible state.</p>

          <p>From our very first Outlet in Chennai, we have grown into a beloved name across <br /> South India serving joy in every slice, bite and loaf.</p>
        </div>
        <div>
              <img src={ourstory1} alt="" height={299} width={450} style={{borderRadius:"20px"}} />
        </div>
      </div>

        <div id='two'>
          <h3>Our Philosophy: Balanced in Every Way</h3> 
          <p>At CK’s Bakery, we believe that great food is all about balance. Every product is crafted with a thoughtful mix of:</p>

          <ul>
            <li>Freshness and flavour</li> 
            <li>Affordability and premium quality</li>
            <li>Innovation and simplicity</li> 
          </ul>

          <p>Whether it’s a festive celebration, a casual coffee break, or a quick mid-day snack, our wide range of offerings ensures there’s something perfect for every mood and moment. </p>
             

            <p>Looking for a <i>bakery near you</i>  that balances quality and taste? CK’s Bakery is your go-to destination.
            </p>

          
        </div>

        <div id='three' style={{paddingBottom:"20px"}}>
          <h3>Crafted for Every Craving </h3>
            <p>Our menu is thoughtfully curated to cater to every craving, every occasion, and every customer. Whether you're searching for a cake shop near me or need birthday cake delivery, we have you covered:</p>

            <ul>
              <li>Signature cakes in timeless and trending flavours—perfect for birthdays, anniversaries, and everyday celebrations.</li>
              <li>Choco Truffle Cakes, our all-time best-sellers, are loved for their rich, decadent taste and moist texture.</li>
              <li>Sandwiches, paninis, and pizzas made fresh with high-quality ingredients, ideal for quick and satisfying bites.</li>
              <li>Brownies, donuts, Swiss rolls, and puddings—the perfect sweet treats to brighten up your day.</li>
              <li>Freshly baked breads available daily, great for your morning toast or hearty sandwiches.</li>
              <li>Seasonal and festive specials, including corporate gift hampers and bulk orders for Diwali, Christmas, New Year, and more.</li>
            </ul>

            <p>Our R&D team constantly innovates to bring you new flavours and product lines, while staying true to the all-time favourites that keep customers coming back.</p>

            <h3>Custom Cakes for Every Story</h3>
            <p>For those once-in-a-lifetime celebrations, we specialize in custom cakes crafted to your themes, colours, and ideas. From designer wedding cakes to  <i>themed birthday cakes for kids and adults</i>, our expert bakers work with precision and creativity to turn your imagination into edible art.</p>

            <p>With online cake ordering and timely birthday cake delivery, we ensure your moments are not only special—but seamless.</p>
          </div>

          <div id='four'>
            <h3>Quality & Service : A Non-Negotiable Standard</h3>

            <p>At CK’s Bakery, quality is our hallmark, and service is our pride. We’ve built robust systems that make sure every product you enjoy is safe, consistent, and satisfying.</p>

            <ul>
              <li>QCF Team: Our in-house Quality Control & Food Safety (QCF) team enforces the highest food safety and hygiene protocols—from ingredient sourcing to final product delivery.</li>
              <li>Vendor Selection: We partner only with vendors who pass our strict screening process, ensuring consistent quality, traceability, and reliability.</li>
              <li>Process Excellence: Every ingredient batch is carefully inspected. Storage, preparation, and display practices are standardized to maintain freshness and eliminate contamination risks.</li>
              <li>Customer Care: Our store teams are trained to deliver warm, courteous, and efficient service. Any concerns or complaints are handled promptly and professionally.</li>
            </ul>

            <p>This attention to detail ensures that every bite you enjoy from CK’s Bakery leaves a lasting impression.</p>
          </div>

          <div id='five'>
            <h3>A Journey That Continues</h3>

            <p>From one humble outlet to over 50 stores across South India, our mission remains unchanged—to spread joy and happiness, one fresh bite at a time.</p>
            <p>As we continue to expand into new cities and communities, we stay committed to delivering:</p>

            <ul>
              <li>Freshness you can trust</li>
              <li>Service you'll appreciate</li>
              <li>And cakes you'll never forget</li>
            </ul>

            <p>Whether you're searching for the best cake shop near me, placing a custom cake order online, or simply craving your favourite choco truffle cake, CK’s Bakery is here to make every moment more delicious.</p>
          </div>

          <Footer/>
    </div>
  )
}

export default Ourstory;