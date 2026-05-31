/**
 * CheckoutPage - Shipping information form with validation
 */

import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCartContext } from '../contexts/CartContext';
import {
  ShippingFormData,
  ShippingFormErrors,
  generateOrderNumber,
  validateShippingForm,
} from '../utils/checkoutValidation';
import './CheckoutPage.css';

const INITIAL_FORM: ShippingFormData = {
  name: '',
  email: '',
  address: '',
  phone: '',
};

const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, clearCart } = useCartContext();
  const [formData, setFormData] = useState<ShippingFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<ShippingFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ShippingFormData, boolean>>>({});

  useEffect(() => {
    if (cart.items.length === 0) {
      navigate('/cart', { replace: true });
    }
  }, [cart.items.length, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const field = name as keyof ShippingFormData;

    setFormData((prev) => {
      const updated = { ...prev, [field]: value };
      if (touched[field]) {
        const fieldErrors = validateShippingForm(updated);
        setErrors((prevErrors) => ({ ...prevErrors, [field]: fieldErrors[field] }));
      }
      return updated;
    });
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = e.target.name as keyof ShippingFormData;
    setTouched((prev) => ({ ...prev, [field]: true }));

    const fieldErrors = validateShippingForm(formData);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateShippingForm(formData);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, address: true, phone: true });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const orderNumber = generateOrderNumber();
    clearCart();
    navigate('/checkout/success', { state: { orderNumber }, replace: true });
  };

  if (cart.items.length === 0) {
    return null;
  }

  return (
    <main className="container">
      <div className="checkout-page">
        <div className="checkout-page-header">
          <h1>Checkout</h1>
          <Link to="/cart" className="btn-secondary">
            Back to Cart
          </Link>
        </div>

        <div className="checkout-page-content">
          <section className="checkout-form-section">
            <h2>Shipping Information</h2>
            <form className="checkout-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.name && touched.name ? 'input-error' : ''}
                  placeholder="Jane Smith"
                  autoComplete="name"
                />
                {errors.name && touched.name && (
                  <span className="field-error" role="alert">{errors.name}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.email && touched.email ? 'input-error' : ''}
                  placeholder="jane@example.com"
                  autoComplete="email"
                />
                {errors.email && touched.email && (
                  <span className="field-error" role="alert">{errors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="address">Address</label>
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.address && touched.address ? 'input-error' : ''}
                  placeholder="123 Main St, City, State 12345"
                  rows={3}
                  autoComplete="street-address"
                />
                {errors.address && touched.address && (
                  <span className="field-error" role="alert">{errors.address}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  className={errors.phone && touched.phone ? 'input-error' : ''}
                  placeholder="(555) 123-4567"
                  autoComplete="tel"
                />
                {errors.phone && touched.phone && (
                  <span className="field-error" role="alert">{errors.phone}</span>
                )}
              </div>

              <button type="submit" className="btn-primary checkout-submit-btn">
                Place Order
              </button>
            </form>
          </section>

          <aside className="checkout-summary">
            <h2>Order Summary</h2>
            <ul className="checkout-items">
              {cart.items.map((item) => (
                <li key={item.id} className="checkout-item">
                  <span className="checkout-item-name">
                    {item.name} × {item.quantity}
                  </span>
                  <span className="checkout-item-price">
                    ${(item.price * item.quantity).toFixed(2)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="checkout-summary-row">
              <span>Items ({cart.totalQuantity}):</span>
              <span>${cart.totalPrice.toFixed(2)}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Shipping:</span>
              <span>Free</span>
            </div>
            <div className="checkout-summary-row total">
              <span>Total:</span>
              <span>${cart.totalPrice.toFixed(2)}</span>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default CheckoutPage;
