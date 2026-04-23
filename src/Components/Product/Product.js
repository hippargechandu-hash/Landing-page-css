import React from 'react'
import "./Product.css"
function Product() {
    return (


        <section className='pp-product-con'>

            <div className='pp-product-header'>
                <h2 id='pp-head'> Hot Picks for Semester Servival </h2>
                <p id='pp-ppara' >Curated just for you - grap these before thre're gone.</p>
            </div>

            <div className='pppp'>

                <div id='pp-containers'>
                    <div className='products'>
                        <div className='product-img'>
                            <img src='https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
                                alt='not foung' className='product-img1' />
                            <div id='love-icon'>

                            </div>
                        </div>
                        <div className='product-content'>

                            <h3 id='ph'>Ergonomic Laptop</h3>
                            <p className='pp-rating'>
                                <span>⭐⭐⭐⭐⭐
                                    <span id='rating'>4.6(127 reviews)</span>
                                </span>
                            </p>
                            <p className='pp-price'>$24.99
                                <span className='pp-prices'>$34.99</span>
                            </p>
                            <button className='pp-btn'>Add to Cart</button>
                        </div>
                    </div>

                </div>
                <div id='pp-containers'>
                    <div className='products'>
                        <div className='product-img'>
                            <img src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1998&q=80'
                                alt='not foung' className='product-img1' />
                            <div id='love-icon'>


                            </div>
                        </div>
                        <div className='product-content'>

                            <h3 id='ph'>Wireless Noise-Cancelling Buds</h3>
                            <p className='pp-rating'>
                                <span>⭐⭐⭐⭐⭐
                                    <span id='rating'>4.9(89 reviews)</span>
                                </span>
                            </p>
                            <p className='pp-price'>$59.99
                                <span className='pp-prices'>$79.99</span>
                            </p>
                            <button className='pp-btn'>Add to Cart</button>
                        </div>
                    </div>

                </div>
                <div id='pp-containers'>
                    <div className='products'>
                        <div className='product-img'>
                            <img src='https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
                                alt='not foung' className='product-img1' />
                            <div id='love-icon'>

                            </div>
                        </div>
                        <div className='product-content'>

                            <h3 id='ph'>undated Acadamic planner</h3>
                            <p className='pp-rating'>
                                <span>⭐⭐⭐⭐⭐
                                    <span id='rating'>4.2(205 reviews)</span>
                                </span>
                            </p>
                            <p className='pp-price'>$12.99
                                <span className='pp-prices'>$18.99</span>
                            </p>
                            <button className='pp-btn'>Add to Cart</button>
                        </div>
                    </div>

                </div>
                <div id='pp-containers'>
                    <div className='products'>
                        <div className='product-img'>
                            <img src='https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80'
                                alt='not foung' className='product-img1' />
                            <div id='love-icon'>

                            </div>
                        </div>
                        <div className='product-content'>

                            <h3 id='ph'>Energy Bookt Drink Pack(12ct)</h3>
                            <p className='pp-rating'>
                                <span>⭐⭐⭐⭐⭐
                                    <span id='rating'>4.8(156 reviews)</span>
                                </span>
                            </p>
                            <p className='pp-price'>$19.99
                                <span className='pp-prices'>$25.99</span>
                            </p>
                            <button className='pp-btn'>Add to Cart</button>
                        </div>
                    </div>
                </div>
            </div>

        </section>


    )
}

export default Product
