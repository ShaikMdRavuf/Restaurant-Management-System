import React from 'react' 
import Navbar from '../comp/navbar'
import Manuitem from '../comp/manuitem'
import Footer from './footer'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTruck } from '@fortawesome/free-solid-svg-icons';
import '../App.css';

const home = () => {
  return (
    <div>
      <div className="container1">
        <Navbar />

        <section className='home-section'>
          <div id="home-intro">
            <div className="home-content">
              <FontAwesomeIcon icon={faTruck} className='truck'/>
              <p>Delivery </p>
            </div>
            <div className="home-content">
              <FontAwesomeIcon icon={faTruck} className='truck'/>
              <p>Quality Products</p>
            </div>
          </div>
        </section>

        <section>
          <hr />
          <Manuitem />
        </section>

      </div>

      <section>
        <Footer/>
      </section>
    </div>


  );
}

export default home