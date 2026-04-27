import React from 'react'
import "./Header.css"
function Header() {
  return (
    
       <section className='sec-3'>
                <div className='sec3-con'>
                    <div className='sec3-head'>
                        <h1 className='sec3-hhh'>What Makes Chandrashekar Diffent? </h1>
                      
                      <div className='sec-para'>
                         <p className='sec-ppp'>
                            Founden by a group of broke college kids in 2023, Sharief started
                            as a dorm-room hack to score cheap tech supplies. Today
                            we're your secret weapon for survivring final week without the ramen-only diet.
                        </p>
                      </div>
                        
                        <ul>
                            <p className='icon-sec'>
                                <li><span><i class="fa-solid fa-car"></i></span>Free Shopping on orders $30+</li>
                                <li><span><i class="fa-solid fa-tags"></i></span>30 day hassle-free return</li>
                                <li><span><i class="fa-solid fa-percent"></i></span>student discount upto 20% off</li>
                                <li><span><i class="fa-regular fa-clock"></i> </span>24/7 chart support(we're night owls too)</li></p>
                        </ul>
                    </div>
                    <div id='con'>
                        <img src='https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
                            alt='not found' className='imge' />
                    </div>

                </div>

            </section>
    
  )
}

export default Header

