/**
 * CheckoutSuccessPage - Order confirmation after successful checkout
 */

import React, { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import './CheckoutSuccessPage.css';

interface CheckoutSuccessState {
  orderNumber: string;
}

const CheckoutSuccessPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state as CheckoutSuccessState | null;

  useEffect(() => {
    if (!state?.orderNumber) {
      navigate('/', { replace: true });
    }
  }, [state, navigate]);

  if (!state?.orderNumber) {
    return null;
  }

  return (
    <main className="container">
      <div className="checkout-success">
        <div className="success-icon" aria-hidden="true">✓</div>
        <h1>Order Confirmed!</h1>
        <p className="success-message">
          Thank you for your order. We&apos;re preparing your pies with love.
        </p>
        <div className="order-number-card">
          <span className="order-number-label">Order Number</span>
          <span className="order-number">{state.orderNumber}</span>
        </div>
        <p className="success-note">
          A confirmation email will be sent shortly with your order details.
        </p>
        <Link to="/" className="btn-primary success-continue-btn">
          Continue Shopping
        </Link>
      </div>
    </main>
  );
};

export default CheckoutSuccessPage;
