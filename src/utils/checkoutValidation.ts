/**
 * Checkout form validation and order helpers
 */

export interface ShippingFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
}

export type ShippingFormErrors = Partial<Record<keyof ShippingFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s\-()]+$/;

export const EMPTY_SHIPPING_FORM: ShippingFormData = {
  name: '',
  email: '',
  phone: '',
  address: '',
};

export function validateShippingForm(data: ShippingFormData): ShippingFormErrors {
  const errors: ShippingFormErrors = {};

  const name = data.name.trim();
  if (!name) {
    errors.name = 'Name is required';
  } else if (name.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  }

  const email = data.email.trim();
  if (!email) {
    errors.email = 'Email is required';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address';
  }

  const phone = data.phone.trim();
  if (!phone) {
    errors.phone = 'Phone number is required';
  } else if (!PHONE_REGEX.test(phone) || phone.replace(/\D/g, '').length < 10) {
    errors.phone = 'Please enter a valid phone number';
  }

  const address = data.address.trim();
  if (!address) {
    errors.address = 'Address is required';
  } else if (address.length < 10) {
    errors.address = 'Please enter a complete address';
  }

  return errors;
}

export function isShippingFormValid(data: ShippingFormData): boolean {
  return Object.keys(validateShippingForm(data)).length === 0;
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `ORD-${timestamp}-${random}`;
}

export const ORDER_PROCESSING_DELAY_MS = 1000;
