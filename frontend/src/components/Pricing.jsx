import { Check } from 'lucide-react'
import React from 'react'
import { Link } from 'react-router-dom'

const Pricing = () => {
  const Pricing = [{
    imgUrl: '/pricing.jpg',
    title: 'QUARTERLY',
    price: 18000,
    lenght: 3
  },
  {
    imgUrl: '/pricing.jpg',
    title: 'HALF-YEARLY',
    price: 36000,
    lenght: 6
  },
  {
    imgUrl: '/pricing.jpg',
    title: 'YEARLY',
    price: 67000,
    lenght: 12
  }
  ]
  return (
    <section className='pricing'>
      <h1>ELITE EDGE FITNESS PLANS</h1>
      <div className="wrapper">
        {Pricing.map((Element) => {
          return (
            <div className='card' key={Element.title}>
              <img src={Element.imgUrl} alt="" />
              <div className="title">
                <h1>{Element.title}</h1>
                <h1>PACKAGE</h1>
                <h3>Rs.{Element.price}</h3>
                <p>For {Element.lenght} Months</p>
              </div>
              <div className="description">
                <p>
                  <Check /> Equipment
                </p>
                <p>
                  <Check /> All Day Free Training
                </p>
                <p>
                  <Check /> Free Restroom
                </p>
                <p>
                  <Check /> 24/7 Skilled Support
                </p>
                <p>
                  <Check /> 20 Days Freezing Option
                </p>
                <Link to='/'>Join Now</Link>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default Pricing
