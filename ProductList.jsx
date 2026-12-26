import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  
  // Calculate total quantity of items in cart from Redux store
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        { name: "Snake Plant", image: "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg", description: "Produces oxygen at night, improving air quality.", cost: "$15" },
        { name: "Peace Lily", image: "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg", description: "Removes mold spores and purifies the air.", cost: "$18" },
        { name: "Spider Plant", image: "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg", description: "Filters formaldehyde and xylene from the air.", cost: "$12" },
        { name: "Aloe Vera", image: "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg", description: "Purifies the air and has healing properties for skin.", cost: "$14" },
        { name: "Boston Fern", image: "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg", description: "Adds humidity to the air and removes toxins.", cost: "$16" },
        { name: "Golden Pothos", image: "https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg", description: "Tolerates neglect and can grow in various conditions.", cost: "$13" }
      ]
    },
    {
      category: "Low Maintenance Plants",
      plants: [
        { name: "ZZ Plant", image: "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=464&auto=format&fit=crop", description: "Thrives in low light and requires minimal watering.", cost: "$20" },
        { name: "Cast Iron Plant", image: "https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg", description: "Hardy plant that tolerates low light and neglect.", cost: "$22" },
        { name: "Chinese Evergreen", image: "https://cdn.pixabay.com/photo/2020/02/05/12/42/plant-4821048_1280.jpg", description: "Easy to care for with attractive patterned foliage.", cost: "$19" },
        { name: "Jade Plant", image: "https://cdn.pixabay.com/photo/2018/07/12/15/33/jade-plant-3533709_1280.jpg", description: "A resilient succulent symbolizing good luck.", cost: "$15" },
        { name: "Rubber Plant", image: "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg", description: "Easy to care for and effective at removing toxins.", cost: "$24" },
        { name: "Parlor Palm", image: "https://cdn.pixabay.com/photo/2020/07/22/15/04/plant-5429136_1280.jpg", description: "Compact indoor palm that adapts to low light.", cost: "$18" }
      ]
    },
    {
      category: "Tropical & Exotic Plants",
      plants: [
        { name: "Monstera Deliciosa", image: "https://cdn.pixabay.com/photo/2018/06/28/14/12/monstera-3504065_1280.jpg", description: "Iconic tropical plant with split, glossy leaves.", cost: "$28" },
        { name: "Fiddle Leaf Fig", image: "https://cdn.pixabay.com/photo/2020/04/12/16/35/fiddle-leaf-fig-5034866_1280.jpg", description: "Stunning statement plant with large violin-shaped leaves.", cost: "$32" },
        { name: "Bird of Paradise", image: "https://cdn.pixabay.com/photo/2019/08/19/14/18/bird-of-paradise-4416341_1280.jpg", description: "Brings a lush, tropical vibe with broad upright leaves.", cost: "$35" },
        { name: "Calathea Orbifolia", image: "https://cdn.pixabay.com/photo/2021/05/03/13/23/calathea-6226251_1280.jpg", description: "Known for its large, striped silver-green foliage.", cost: "$22" },
        { name: "Anthurium", image: "https://cdn.pixabay.com/photo/2016/09/03/19/22/anthurium-1642573_1280.jpg", description: "Produces vibrant, glossy red heart-shaped blooms.", cost: "$20" },
        { name: "Swiss Cheese Vine", image: "https://cdn.pixabay.com/photo/2021/08/05/12/06/monstera-adansonii-6523886_1280.jpg", description: "Trailing vine featuring unique perforated leaves.", cost: "$16" }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  return (
    <div>
      {/* Navbar present on both Product Listing and Cart pages */}
      <div className="navbar" style={{ backgroundColor: '#4CAF50', color: '#fff', padding: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '20px' }}>
        <div className="tag">
          <div className="luxury">
            <a href="/" onClick={(e) => { e.preventDefault(); onHomeClick(); }} style={{ textDecoration: 'none', color: 'white' }}>
              <h3>Paradise Nursery</h3>
              <i style={{ fontSize: '14px' }}>Where Green Meets Serenity</i>
            </a>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '30px' }}>
          <a href="#" onClick={(e) => { e.preventDefault(); onHomeClick(); }} style={{ color: 'white', textDecoration: 'none' }}>Home</a>
          <a href="#" onClick={handlePlantsClick} style={{ color: 'white', textDecoration: 'none' }}>Plants</a>
          <a href="#" onClick={handleCartClick} style={{ color: 'white', textDecoration: 'none', position: 'relative' }}>
            <h1 className='cart' style={{ margin: 0, fontSize: '24px' }}>
              🛒 <span className='cart_quantity_count' style={{ backgroundColor: 'red', borderRadius: '50%', padding: '2px 8px', fontSize: '14px' }}>{totalItems}</span>
            </h1>
          </a>
        </div>
      </div>

      {!showCart ? (
        <div className="product-grid" style={{ padding: '20px' }}>
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h1 style={{ textAlign: 'center', margin: '20px 0' }}>{category.category}</h1>
              <div className="product-list" style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', justifyContent: 'center' }}>
                {category.plants.map((plant, plantIndex) => (
                  <div className="product-card" key={plantIndex} style={{ border: '1px solid #ccc', padding: '15px', width: '250px', textAlign: 'center', borderRadius: '8px' }}>
                    <img className="product-image" src={plant.image} alt={plant.name} style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '5px' }} />
                    <div className="product-title" style={{ fontWeight: 'bold', margin: '10px 0' }}>{plant.name}</div>
                    <div className="product-description" style={{ fontSize: '14px', color: '#555' }}>{plant.description}</div>
                    <div className="product-cost" style={{ color: '#e74c3c', fontWeight: 'bold', margin: '10px 0' }}>{plant.cost}</div>
                    <button
                      className={`product-button ${addedToCart[plant.name] ? 'added-to-cart' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={!!addedToCart[plant.name]}
                      style={{
                        backgroundColor: addedToCart[plant.name] ? 'gray' : '#4CAF50',
                        color: 'white',
                        border: 'none',
                        padding: '10px 15px',
                        cursor: addedToCart[plant.name] ? 'not-allowed' : 'pointer',
                        borderRadius: '5px'
                      }}
                    >
                      {addedToCart[plant.name] ? 'Added to Cart' : 'Add to Cart'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;