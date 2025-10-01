import React from 'react'
import logo from '../assets/Doubletick Logo.png'
import './Navbar.css'


const Navbar = () => {
  return (
    <div className='navbar'>
        {/* the div below is my quicksells logo here!! */}
      <div className='logo_quicksell'>
        <img src={logo} alt="Logo" />
      </div>

      {/* the below is the next navbar that is the customers part down below */}
      <div className='customers_maindiv'>
        <div className='all_cust'>
        <p className='customers'>All customers</p>
        <div className='numbers_part'>
            <p>1234</p>
        </div>
      </div>
      </div>
    </div>
  )
}

export default Navbar;
