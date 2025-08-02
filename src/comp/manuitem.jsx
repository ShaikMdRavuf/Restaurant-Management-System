import React, { useEffect, useState } from 'react';
import {Link} from 'react-router-dom';

const MenuItem = () => {
  const [items, setItems] = useState([]); // Initialize state to hold items

  useEffect(() => {
    const getData = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/items');
        const data = await res.json();

        // console.log(data);

        setItems(data); // store in state
      } catch (err) {
        console.error('Error fetching data:', err);
      }
    };

    getData();
  }, []);

  return (
     <div>
      <h1>Menu Items</h1>
      <div id="menu-items">
        {items.map((item) => {
          return (
            <div className='item' key={item.id}>
              <Link to={`/viewitem/${item.id}`}>
                {item.imageurl && <img src={item.imageurl} alt={item.name} />}
                <div className='item-details'>
                  <h2>{item.name}</h2>
                  <div className='item-meta'>
                    <span className='price'>Price: {item.prise}</span>
                    <span>Rating: {item.rating} ⭐</span>
                  </div>
                  {item.discount>0 && <p>Discount: {item.discount}% off!</p>}
                  {!item.isstock && <p style={{ color: 'red' }}>Out of Stock</p>}
                </div>
              </Link>

            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MenuItem;
