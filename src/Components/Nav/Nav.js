import React from 'react'
import "./nav.css"
const Nav = () => {
    return (
       
            <nav>

                <h1 className='hh'>
                    <span>
                        <i class="fa-solid fa-book-open"></i>

                    </span>
                    Chandrashekar
                </h1>

                <ul className='links'>
                    <li>
                        <span>  <i class="fa-solid fa-house"></i> </span>  Home</li>
                    <li>
                        <span><i class="fa-solid fa-shop"></i></span>Shop</li>
                    <li> 
                        <span><i class="fa-solid fa-circle-info"></i></span> About</li>
                    <li>
                        <span><i class="fa-solid fa-address-card"></i></span>contact</li>
                    <li>
                        <span><i class="fa-solid fa-cart-arrow-down"></i></span>Cart</li>
                </ul>

                <div className='menu'>
                    <a href='#box' >
                        <i class="fa-solid fa-bars"></i> </a>

                 </div>

                <div className='canva' id='box'>
                    <a href="#" className="close">
                        <i class="fa-solid fa-xmark"></i></a>

                    <ul className='canva-links'>
                        <li>
                            <span>  <i class="fa-solid fa-house"></i> </span>  Home</li>
                        <li>
                            <span><i class="fa-solid fa-shop"></i></span>Shop</li>
                        <li> <span><i class="fa-solid fa-circle-info"></i></span>    About</li>
                        <li><span><i class="fa-solid fa-address-card"></i></span>    contact</li>
                        <li><span><i class="fa-solid fa-cart-arrow-down"></i></span>
                            Cart</li>
                    </ul>
                </div>

            </nav>
            
       
    )
}

export default Nav
