import React from 'react'
import jn1 from '../Asset/flex10.jpeg'
import jn2 from '../Asset/flex5.jpeg'

function Carousel() {
  return (
    <div>
      <div
        id="carouselExampleControls"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img src={jn1} className="d-block w-100" alt="slide1" />
           
          </div>

          <div className="carousel-item">
            <img src={jn2} className="d-block w-100" alt="slide2" />
          </div>

          <div className="carousel-item">
            <img src={jn1} className="d-block w-100" alt="slide3" />
          </div>
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          
        </button>

        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleControls"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
      
        </button>
      </div>
    </div>
  )
}

export default Carousel