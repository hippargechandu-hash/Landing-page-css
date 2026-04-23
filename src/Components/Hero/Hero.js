import React from 'react'
import "./hero.css"
const Hero = () => {
  return (
    <div>
         <section className='hero'>
                <div className='hero-section'>

                    <div className='hero-heading'>

                       
                            <h1 className='hero-hed'>unlock campus life with chandu </h1>
                            <p className='para-1'>Discover budject-friendly gadgets,stydy tool, and dorm vibes that
                                fit your student wallet.Fast delivery,epicdeals- epic because
                                acing exams shouldn't cost a fortune.
                            </p>
                            <div className='hero-btn'>
                                <button className='hero-btn1'>BrowserDeal</button>
                                <button className='hero-btn2'>Lern More</button>
                            </div>
                        
                    </div>

                    <div className='hero-image'>
                            <img src="https://images.unsplash.com/photo-1577985043696-8bd54d9f093f?ixlib=rb-4.0.3&amp;ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&amp;auto=format&amp;fit=crop&amp;w=2070&amp;q=80"
                                alt="Vibrant student campus life" className='img' />
                    </div>
                </div>

            </section>

      
    </div>
  )
}

export default Hero
