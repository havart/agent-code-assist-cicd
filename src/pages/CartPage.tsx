/**
 * CartPage Component - Full cart page with checkout action
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartContext } from '../contexts/CartContext';
import CartItem from '../components/Cart/CartItem';
import OrderSummary from '../components/OrderSummary/OrderSummary';
import EmptyState from '../components/EmptyState/EmptyState';
import './CartPage.css';

const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCartContext();

  if (cart.items.length === 0) {
    return (
      <EmptyState
        pageTitle="Your Cart"
        heading="Your cart is empty"
        message="Add some delicious pies to get started!"
        actionLabel="Continue Shopping"
        actionTo="/"
      />
    );
  }

  return (
    <main className="container">
      <div className="cart-page">
        <div className="cart-page-header">
          <h1>Your Cart</h1>
          <button className="btn-secondary" onClick={clearCart}>
            Clear Cart
          </button>
        </div>

        <div className="two-column-layout">
          <div className="cart-items-list">
            {cart.items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <OrderSummary
            cart={cart}
            action={{
              label: 'Proceed to Checkout',
              onClick: () => navigate('/checkout'),
              className: 'btn-primary order-summary-action',
            }}
          />
        </div>
      </div>
    </main>
  );
};

export default CartPage;
