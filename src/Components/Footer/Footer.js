import React from 'react'
import "./Footer.css"
function Footer() {
  return (
    <div>
          <footer>
                <div className="footer-contaner">
                    <div className='footer-con'>
                        <div className="footer-div1">
                            <h1 className='footer-hh2'>Chandrashekar</h1>
                            <p className='footer-pp'>Making student life a littele less chaotic,
                                one deal at a time.
                            </p>
                            <div className='footer-links'>
                                <p><span><i class="fa-brands fa-square-instagram"></i></span></p>
                                <p><span><i class="fa-brands fa-tiktok"></i></span></p>
                                <p><span><i class="fa-solid fa-gauge"></i></span></p>
                            </div>
                        </div>

                        <div className="footer-div1">

                            <h1 className='footer-hh2'>QuickLinks</h1>
                            <p className='footer-div1-pp'>
                                <p>Shipping info</p>
                                <p>Return</p>
                                <p>Student Perks</p>
                            </p>

                        </div>

                        <div className="footer-div1 ">
                            <h1 className='footer-hh2'>Support</h1>
                            <p className='footer-div1-pp'>
                                <p>Help Center</p>
                                <p>Contact Us</p>
                                <p>Privecy Policy</p>
                            </p>
                        </div>
                    </div>
                    <br></br>
                    <hr id='hrr'></hr>
                    <br></br>
                    <h3 className='footer-line'>2025 Sharief Co.All rights reverved.|
                        Built with <span>🩷</span>for students.
                    </h3>
                </div>
            </footer>

      
    </div>
  )
}

export default Footer
