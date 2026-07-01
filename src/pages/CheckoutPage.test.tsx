import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import CheckoutPage from './CheckoutPage';

const mockNavigate = vi.fn();
const mockUseCartContext = vi.fn();

function renderCheckoutPage() {
  return render(
    <MemoryRouter>
      <CheckoutPage />
    </MemoryRouter>
  );
}

vi.mock('../contexts/CartContext', () => ({
  useCartContext: () => mockUseCartContext(),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

describe('CheckoutPage', () => {
  beforeEach(() => {
    mockNavigate.mockReset();
    mockUseCartContext.mockReset();
    mockUseCartContext.mockReturnValue({
      cart: { items: [{ id: '1', name: 'Apple Pie', price: 12.99, quantity: 1 }], totalQuantity: 1, totalPrice: 12.99 },
    });
    vi.spyOn(window, 'alert').mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders an empty-state message when the cart is empty', () => {
    mockUseCartContext.mockReturnValue({
      cart: { items: [], totalQuantity: 0, totalPrice: 0 },
    });

    renderCheckoutPage();

    expect(screen.getByRole('heading', { name: /checkout/i })).toBeInTheDocument();
    expect(screen.getByText(/add some delicious pies to your cart before checking out/i)).toBeInTheDocument();
  });

  it('shows validation errors for invalid input and blocks submission', async () => {
    const user = userEvent.setup({ delay: null });
    renderCheckoutPage();

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const phoneInput = screen.getByLabelText(/phone number/i);
    const addressInput = screen.getByLabelText(/shipping address/i);

    await user.type(nameInput, 'A');
    await waitFor(() => expect(nameInput).toHaveValue('A'));
    await user.type(emailInput, 'bad-email');
    await waitFor(() => expect(emailInput).toHaveValue('bad-email'));
    await user.type(phoneInput, '123');
    await waitFor(() => expect(phoneInput).toHaveValue('123'));
    await user.type(addressInput, 'short');
    await waitFor(() => expect(addressInput).toHaveValue('short'));

    const form = screen.getByRole('button', { name: /place order/i }).closest('form');
    expect(form).not.toBeNull();
    fireEvent.submit(form!);

    expect(await screen.findByText('Name must be at least 2 characters')).toBeInTheDocument();
    expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument();
    expect(screen.getByText('Please enter a valid phone number')).toBeInTheDocument();
    expect(screen.getByText('Please enter a complete address')).toBeInTheDocument();
    expect(mockNavigate).not.toHaveBeenCalled();
  });

  it('accepts boundary-valid phone input and submits successfully', async () => {
    const user = userEvent.setup({ delay: null });
    renderCheckoutPage();

    const nameInput = screen.getByLabelText(/full name/i);
    const emailInput = screen.getByLabelText(/email/i);
    const phoneInput = screen.getByLabelText(/phone number/i);
    const addressInput = screen.getByLabelText(/shipping address/i);

    await user.type(nameInput, 'Jane Doe');
    await waitFor(() => expect(nameInput).toHaveValue('Jane Doe'));
    await user.type(emailInput, 'jane@example.com');
    await waitFor(() => expect(emailInput).toHaveValue('jane@example.com'));
    await user.type(phoneInput, '1234567890');
    await waitFor(() => expect(phoneInput).toHaveValue('1234567890'));
    await user.type(addressInput, '123 Main Street, Springfield');
    await waitFor(() => expect(addressInput).toHaveValue('123 Main Street, Springfield'));

    vi.spyOn(global, 'setTimeout').mockImplementationOnce((callback) => {
        if (typeof callback === 'function') {
            setTimeout(callback, 0); 
        }
        return 123 as any;
    });

    const form = screen.getByRole('button', { name: /place order/i }).closest('form');
    expect(form).not.toBeNull();
    fireEvent.submit(form!);

    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith(
        '/checkout-success',
        expect.objectContaining({
          state: expect.objectContaining({
            orderNumber: expect.stringMatching(/^ORD-/),
          }),
        })
      );
    });
  });

  it('shows an alert when submission fails unexpectedly', async () => {
        const user = userEvent.setup();
        renderCheckoutPage();

        await user.type(screen.getByLabelText(/full name/i), 'Jane Doe');
        await user.type(screen.getByLabelText(/email/i), 'jane@example.com');
        await user.type(screen.getByLabelText(/phone number/i), '1234567890');
        await user.type(screen.getByLabelText(/shipping address/i), '123 Main Street, Springfield');

        vi.spyOn(global, 'setTimeout').mockImplementationOnce(() => {
            throw new Error('timed out');
        });
        
        const form = screen.getByRole('button', { name: /place order/i }).closest('form');
        expect(form).not.toBeNull();
        fireEvent.submit(form!);

        await waitFor(() => {
        expect(window.alert).toHaveBeenCalledWith('There was an error processing your order. Please try again.');
        });
    });
});
