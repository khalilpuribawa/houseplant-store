import React, { useState } from 'react';
import ProductList from './ProductList';
import CartPage from './CartPage';
import { useSelector } from 'react-redux';

function App() {
  const [view, setView] = useState('landing');
  const totalItems = useSelector(state => state.cart.items.reduce((total, item) => total + item.quantity, 0));

  if (view === 'landing') {
    return (
      <div style={{ textAlign: 'center', padding: '50px', backgroundImage: 'url("https://images.unsplash.com/photo-1470058869958-2a77ade41c02?q=80&w=2070")', backgroundSize: 'cover', height: '100vh', color: 'white' }}>
        <h1>Paradise Nursery</h1>
        <p>Your one-stop shop for beautiful houseplants.</p>
        <button onClick={() => setView('products')} style={{ padding: '15px 30px', fontSize: '1.2rem', cursor: 'pointer' }}>Get Started</button>
      </div>
    );
  }

  return (
    <div>
      {/* Header Section */}
      <nav style={{ display: 'flex', justifyContent: 'space-around', padding: '20px', backgroundColor: '#2e7d32', color: 'white' }}>
        <div onClick={() => setView('landing')} style={{ cursor: 'pointer' }}>Paradise Nursery</div>
        <div onClick={() => setView('products')} style={{ cursor: 'pointer' }}>Products</div>
        <div onClick={() => setView('cart')} style={{ cursor: 'pointer' }}>
          🛒 Cart <span>({totalItems})</span>
        </div>
      </nav>

      {/* Content Section */}
      {view === 'products' ? <ProductList /> : <CartPage onContinueShopping={() => setView('products')} />}
    </div>
  );
}

export default App;