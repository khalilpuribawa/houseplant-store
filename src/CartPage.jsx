import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateQuantity, removeItem } from './cartslice';

function CartPage({ onContinueShopping }) {
  const cart = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotal = () => cart.reduce((total, item) => total + (item.cost * item.quantity), 0);
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Total Items: {totalItems}</h2>
      <h2>Total Cost: ${calculateTotal()}</h2>
      {cart.map(item => (
        <div key={item.name} style={{ display: 'flex', alignItems: 'center', borderBottom: '1px solid #eee', padding: '10px' }}>
          <img src={item.image} alt={item.name} width="80" />
          <div style={{ marginLeft: '20px' }}>
            <h3>{item.name} (Unit: ${item.cost})</h3>
            <button onClick={() => dispatch(updateQuantity({name: item.name, amount: -1}))}>-</button>
            <span style={{ margin: '0 10px' }}>{item.quantity}</span>
            <button onClick={() => dispatch(updateQuantity({name: item.name, amount: 1}))}>+</button>
            <p>Subtotal: ${item.cost * item.quantity}</p>
            <button onClick={() => dispatch(removeItem(item.name))} style={{ color: 'red' }}>Delete</button>
          </div>
        </div>
      ))}
      <div style={{ marginTop: '20px' }}>
        <button onClick={onContinueShopping} style={{ marginRight: '10px' }}>Continue Shopping</button>
        <button onClick={() => alert('Coming Soon')}>Checkout</button>
      </div>
    </div>
  );
}

export default CartPage;