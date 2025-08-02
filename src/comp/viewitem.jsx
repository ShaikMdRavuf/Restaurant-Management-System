 import React, { useEffect, useState } from 'react';
import { useParams, useNavigate ,Link} from 'react-router-dom'; // Import useParams and useNavigate
import './viewitem.css'


const ViewItem = () => {
  const { id } = useParams(); // Get the 'id' from the URL parameters
  const navigate = useNavigate(); // Hook to programmatically navigate
  const [item, setItem] = useState(null); // State to store the fetched item details
  const [loading, setLoading] = useState(true); // Loading state
  const [error, setError] = useState(null); // Error state

  useEffect(() => {
    const fetchItemDetails = async () => {
      try {
        // Option 1: Fetch from your backend API (Recommended for real apps)
        const res = await fetch(`http://localhost:5000/api/items/${id}`);
        if (!res.ok) {
          throw new Error(`HTTP error! status: ${res.status}`);
        }
        const data = await res.json();
        setItem(data);
      } catch (err) {
        console.error('Error fetching item details:', err);
        setError('Failed to load item details.');
      } finally {
        setLoading(false);
      }
    };

    fetchItemDetails();
  }, [id, navigate]); // Rerun effect if id changes or navigate function changes


  if (loading) {
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Loading item details...</div>;
  }

  if (error) {
    return <div style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>Error: {error}</div>;
  }

  if (!item) {
    // This case should ideally be covered by error handling if item not found
    return <div style={{ textAlign: 'center', marginTop: '50px' }}>Item not found.</div>;
  }

  return (
    <div className="item-box">
      <div className="item-info">
        <div className="item-image">
          {item.imageurl && <img src={item.imageurl} alt={item.name} />}
        </div>

        <div className="item-description">
          <h1>{item.name}</h1>

          <p> Description: {item.description} </p>
          <p className='price'> Price: ${item.prise} </p>
          <p>Category: {item.category}</p>
          <p> Rating: {item.rating} ⭐ ({item.time} min prep time) </p>
          {item.discount > 0 && (
            <p> Special Discount: <span style={{ color: "#dc3545", fontWeight: "bold" }}>{item.discount}% off!</span>{" "}  </p>
          )}
          <p>Status: <span style={{ color: item.isstock ? "#28a745" : "#dc3545", fontWeight: "bold" }}> {item.isstock ? "In Stock" : "Out of Stock"}</span>  </p>
         <div>
           <button onClick={()=>{ navigate(-1)}}> &larr; Back to Manu </button>
           <Link to='/orders'><button>Order now </button></Link>
         </div>
        </div>
      </div>
    </div>

    // <div className='container1'>
    //   {/* <button onClick={() => navigate(-1)} > &larr; Back to Menu </button> */}
    //  
  );
};

export default ViewItem;