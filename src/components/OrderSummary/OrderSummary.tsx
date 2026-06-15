/**
 * OrderSummary - Reusable cart totals and line items
 */

import React from 'react';
import { Cart } from '../../types/pie';
import { formatPrice } from '../../utils/formatters';
import './OrderSummary.css';

export interface OrderSummaryAction {
  label: string;
  onClick: () => void;
  className?: string;
  disabled?: boolean;
}

interface OrderSummaryProps {
  cart: Cart;
  title?: string;
  showLineItems?: boolean;
  action?: OrderSummaryAction;
}

const OrderSummary: React.FC<OrderSummaryProps> = ({
  cart,
  title = 'Order Summary',
  showLineItems = false,
  action,
}) => {
  return (
    <aside className="order-summary">
      <h2>{title}</h2>

      {showLineItems && cart.items.length > 0 && (
        <ul className="order-summary-items">
          {cart.items.map((item) => (
            <li key={item.id} className="order-summary-item">
              <span className="order-summary-item-name">{item.name}</span>
              <span className="order-summary-item-quantity">x{item.quantity}</span>
              <span className="order-summary-item-price">
                {formatPrice(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>
      )}

      <div className="summary-row">
        <span>Items ({cart.totalQuantity}):</span>
        <span>{formatPrice(cart.totalPrice)}</span>
      </div>
      <div className="summary-row">
        <span>Shipping:</span>
        <span>Free</span>
      </div>
      <div className="summary-row total">
        <span>Total:</span>
        <span>{formatPrice(cart.totalPrice)}</span>
      </div>

      {action && (
        <button
          type="button"
          className={action.className ?? 'btn-primary order-summary-action'}
          onClick={action.onClick}
          disabled={action.disabled}
        >
          {action.label}
        </button>
      )}
    </aside>
  );
};

export default OrderSummary;
