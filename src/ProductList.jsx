import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './cartslice';

const plants = [
  { category: 'Air Purifying', name: 'Snake Plant', cost: 15, image: 'https://via.placeholder.com/150' },
  { category: 'Air Purifying', name: 'Aloe Vera', cost: 10, image: 'https://via.placeholder.com/150' },
  { category: 'Indoor', name: 'Peace Lily', cost: 20, image: 'https://via.placeholder.com/150' },
  { category: 'Indoor', name: 'Spider Plant', cost: 12, image: 'https://via.placeholder.com/150' },
  { category: 'Low Maintenance', name: 'Cast Iron Plant', cost: 25, image: 'https://via.placeholder.com/150' },
  { category: 'Low Maintenance', name: 'Succulent', cost: 8, image: 'https://via.placeholder.com/150' },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  return (
    <div className="product-list">
      {['Air Purifying', 'Indoor', 'Low Maintenance'].map(cat => (
        <div key={cat}>
          <h2 style={{textAlign: 'center', marginTop: '20px'}}>{cat}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
            {plants.filter(p => p.category === cat).map(plant => {
              const isInCart = cartItems.some(item => item.name === plant.name);
              return (
                <div key={plant.name} style={{ border: '1px solid #ccc', margin: '10px', padding: '10px', borderRadius: '8px', width: '200px' }}>
                  <img src={plant.image} alt={plant.name} style={{width: '100%'}} />
                  <h3>{plant.name}</h3>
                  <p>${plant.cost}</p>
                  <button 
                    disabled={isInCart}
                    onClick={() => dispatch(addItem(plant))}
                    style={{ backgroundColor: isInCart ? '#ccc' : '#4CAF50', color: 'white', padding: '10px', border: 'none', cursor: 'pointer' }}
                  >
                    {isInCart ? 'Added to Cart' : 'Add to Cart'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;