/**
 * CheckoutPage Component - Checkout form with shipping information
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCartContext } from '../contexts/CartContext';
import OrderSummary from '../components/OrderSummary/OrderSummary';
import EmptyState from '../components/EmptyState/EmptyState';
import {
  EMPTY_SHIPPING_FORM,
  generateOrderNumber,
  ORDER_PROCESSING_DELAY_MS,
  ShippingFormData,
  ShippingFormErrors,
  validateShippingForm,
} from '../utils/checkoutValidation';
import './CheckoutPage.css';

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart } = useCartContext();
  const [formData, setFormData] = useState<ShippingFormData>(EMPTY_SHIPPING_FORM);
  const [errors, setErrors] = useState<ShippingFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const field = name as keyof ShippingFormData;

    setFormData((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateShippingForm(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => setTimeout(resolve, ORDER_PROCESSING_DELAY_MS));
      const orderNumber = generateOrderNumber();
      navigate('/checkout-success', { state: { orderNumber } });
    } catch (error) {
      console.error('Error processing order:', error);
      setIsSubmitting(false);
      alert('There was an error processing your order. Please try again.');
    }
  };

  if (cart.items.length === 0) {
    return (
      <EmptyState
        pageTitle="Checkout"
        heading="Your cart is empty"
        message="Add some delicious pies to your cart before checking out!"
        actionLabel="Continue Shopping"
        actionTo="/"
      />
    );
  }

  return (
    <main className="container">
      <div className="checkout-page">
        <h1>Checkout</h1>

        <div className="two-column-layout">
          <div className="checkout-form-container">
            <form className="checkout-form" onSubmit={handleSubmit} noValidate>
              <h2>Shipping Information</h2>

              <div className="form-group">
                <label htmlFor="name">
                  Full Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={errors.name ? 'error' : ''}
                  placeholder="John Doe"
                  autoComplete="name"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email">
                  Email <span className="required">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={errors.email ? 'error' : ''}
                  placeholder="john.doe@example.com"
                  autoComplete="email"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone">
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={errors.phone ? 'error' : ''}
                  placeholder="(555) 123-4567"
                  autoComplete="tel"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="address">
                  Shipping Address <span className="required">*</span>
                </label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className={errors.address ? 'error' : ''}
                  placeholder="123 Main Street, City, State, ZIP Code"
                  rows={4}
                  autoComplete="street-address"
                />
                {errors.address && <span className="error-message">{errors.address}</span>}
              </div>

              <button
                type="submit"
                className="btn-primary submit-btn"
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Processing...' : 'Place Order'}
              </button>
            </form>
          </div>

          <OrderSummary cart={cart} showLineItems />
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
