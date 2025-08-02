 import React from 'react'
 import { Link } from 'react-router-dom'
 import '../App.css'
 
 const navbar = () => {
   return (
     <div>
        <div className='navbar'>
            <nav>
                <ul>
                    <li><Link to='/manu'>Login</Link></li>
                    <li><Link to='/orders'>Sign in</Link></li>
                    <li><Link to='/admin'>Profile</Link></li>
                </ul>
            </nav>
        </div>
     </div>
   )
 }
 
 export default navbar