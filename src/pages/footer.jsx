 import React from 'react' 
 import './footer.css'
 import {Link} from 'react-router-dom'
 
 const footer = () => {
   return (
     <div>
        <footer className='footer'>
            <div className='footer-left'>
                <h3>Important Links </h3>
                <p><Link to='/orders'> orders</Link></p>
                <p><Link to='/manu'> Manu </Link></p>
                <p><Link to='/profile'>profile</Link></p>
            </div>

            <div className='footer-right'>
                <div></div>
                <div>
                  <h1>Thank you for visiting our restaurant </h1>
                <p> © All rights reserved</p>
                <p>Contact us at: <a href="mailto:shaikmohammadravuf@gmail.com">shaikmohammadravuf@gmail.com</a></p>
                </div>
            </div>

        </footer>
     </div>
   )
 }
 
 export default footer