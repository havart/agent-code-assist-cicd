export interface ShippingFormData {
  name: string;
  email: string;
  address: string;
  phone: string;
}

export type ShippingFormErrors = Partial<Record<keyof ShippingFormData, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[\d\s\-().+]{10,}$/;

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

  const address = data.address.trim();
  if (!address) {
    errors.address = 'Address is required';
  } else if (address.length < 5) {
    errors.address = 'Please enter a complete address';
  }

  const phone = data.phone.trim();
  if (!phone) {
    errors.phone = 'Phone number is required';
  } else if (!PHONE_REGEX.test(phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  return errors;
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `BPS-${timestamp}-${random}`;
}
