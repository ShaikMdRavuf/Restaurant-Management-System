import React from 'react';
import './manu.css'

const Menu = () => {
  return (
    <div className="mega-menu">
      <h2>Menu Categories</h2>
      <ul className="main-menu">
        <li className="menu-item">
          Veg
          <ul className="submenu">
            <li className="submenu-title">More in Veg</li>
            <li>Salads</li>
            <li>Curries</li>
            <li>Rice</li>
            <li>Soups</li>
          </ul>
        </li>

        <li className="menu-item">
          Non-Veg
          <ul className="submenu">
            <li className="submenu-title">More in Non-Veg</li>
            <li>Chicken</li>
            <li>Mutton</li>
            <li>Fish</li>
            <li>Kebabs</li>
          </ul>
        </li>

        <li className="menu-item">
          Drinks
          <ul className="submenu">
            <li className="submenu-title">More in Drinks</li>
            <li>Soft Drinks</li>
            <li>Mocktails</li>
            <li>Energy Drinks</li>
            <li>Milkshakes</li>
          </ul>
        </li>

        <li className="menu-item">
          Snacks
          <ul className="submenu">
            <li className="submenu-title">More in Snacks</li>
            <li>Fries</li>
            <li>Chaats</li>
            <li>Pakoras</li>
            <li>Sandwiches</li>
          </ul>
        </li>
      </ul>
    </div>
  );
};

export default Menu;






// import React, { useEffect, useState } from 'react';
// import './manu.css';

// const itemData = {
//   Salads: ["Greek Salad", "Caesar Salad"],
//   Curries: ["Paneer Butter Masala", "Mixed Veg Curry"],
//   Rice: ["Fried Rice", "Jeera Rice"],
//   Soups: ["Tomato Soup", "Sweet Corn Soup"],

//   Chicken: ["Chicken Curry", "Grilled Chicken"],
//   Mutton: ["Mutton Rogan Josh", "Mutton Korma"],
//   Fish: ["Fried Fish", "Fish Curry"],
//   Kebabs: ["Seekh Kebab", "Hara Bhara Kebab"],

//   "Soft Drinks": ["Coke", "Pepsi"],
//   Mocktails: ["Virgin Mojito", "Blue Lagoon"],
//   "Energy Drinks": ["Red Bull", "Monster"],
//   Milkshakes: ["Chocolate Shake", "Strawberry Shake"],

//   Fries: ["French Fries", "Peri Peri Fries"],
//   Chaats: ["Pani Puri", "Bhel Puri"],
//   Pakoras: ["Onion Pakora", "Paneer Pakora"],
//   Sandwiches: ["Veg Sandwich", "Cheese Sandwich"]
// };

// const Menu = () => {
//   const [menuData, setMenuData] = useState([]);
//   const [selectedItems, setSelectedItems] = useState([]);

//   // Simulate API call
//   useEffect(() => {
//     const fetchMenu = async () => {
//       const res = await fetch('https://mocki.io/v1/e269b618-1a8b-4a48-94dc-78b7804209c0'); // Replace with your API
//       const data = await res.json();
//       setMenuData(data);
//     };
//     fetchMenu();
//   }, []);

//   const handleSubCategoryClick = (sub) => {
//     setSelectedItems(itemData[sub] || []);
//   };

//   return (
//     <div className="mega-menu">
//       <h2>Menu Categories</h2>
//       <ul className="main-menu">
//         {menuData.map((cat, index) => (
//           <li key={index} className="menu-item">
//             {cat.category}
//             <ul className="submenu">
//               <li className="submenu-title">More in {cat.category}</li>
//               {cat.subcategories.map((sub, idx) => (
//                 <li key={idx} onClick={() => handleSubCategoryClick(sub)}>
//                   {sub}
//                 </li>
//               ))}
//             </ul>
//           </li>
//         ))}
//       </ul>

//       <div className="items-display">
//         <h3>Items:</h3>
//         {selectedItems.length > 0 ? (
//           <ul>
//             {selectedItems.map((item, i) => (
//               <li key={i}>{item}</li>
//             ))}
//           </ul>
//         ) : (
//           <p>Select a sub-category to view items.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Menu;

// ======================================================

// import React, { useEffect, useState } from 'react';
// import './manu.css';

// const itemData = {
//   Salads: ["Greek Salad", "Caesar Salad"],
//   Curries: ["Paneer Butter Masala", "Mixed Veg Curry"],
//   Rice: ["Fried Rice", "Jeera Rice"],
//   Soups: ["Tomato Soup", "Sweet Corn Soup"],

//   Chicken: ["Chicken Curry", "Grilled Chicken"],
//   Mutton: ["Mutton Rogan Josh", "Mutton Korma"],
//   Fish: ["Fried Fish", "Fish Curry"],
//   Kebabs: ["Seekh Kebab", "Hara Bhara Kebab"],

//   "Soft Drinks": ["Coke", "Pepsi"],
//   Mocktails: ["Virgin Mojito", "Blue Lagoon"],
//   "Energy Drinks": ["Red Bull", "Monster"],
//   Milkshakes: ["Chocolate Shake", "Strawberry Shake"],

//   Fries: ["French Fries", "Peri Peri Fries"],
//   Chaats: ["Pani Puri", "Bhel Puri"],
//   Pakoras: ["Onion Pakora", "Paneer Pakora"],
//   Sandwiches: ["Veg Sandwich", "Cheese Sandwich"]
// };

// const Menu = () => {
//   const [menuData, setMenuData] = useState([]);
//   const [selectedItems, setSelectedItems] = useState([]);

//   // Simulate API call
//   useEffect(() => {
//     const fetchMenu = async () => {
//       const res = await fetch('http://localhost:5000/api/items/'); // Replace with your API
//       const data = await res.json();
//       setMenuData(data);
//     };
//     fetchMenu();
//   }, []);

//   const handleSubCategoryClick = (sub) => {
//     setSelectedItems(itemData[sub] || []);
//   };

//   return (
//     <div className="mega-menu">
//       <h2>Menu Categories</h2>
//       <ul className="main-menu">
//         {menuData.map((cat, index) => (
//           <li key={index} className="menu-item">
//             {cat.category}
//             <ul className="submenu">
//               <li className="submenu-title">More in {cat.category}</li>
//               {cat.subcategories.map((sub, idx) => (
//                 <li key={idx} onClick={() => handleSubCategoryClick(sub)}>
//                   {sub}
//                 </li>
//               ))}
//             </ul>
//           </li>
//         ))}
//       </ul>

//       <div className="items-display">
//         <h3>Items:</h3>
//         {selectedItems.length > 0 ? (
//           <ul>
//             {selectedItems.map((item, i) => (
//               <li key={i}>{item}</li>
//             ))}
//           </ul>
//         ) : (
//           <p>Select a sub-category to view items.</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Menu;

