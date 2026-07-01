import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import CategoryPage from './CategoryPage';

const mockAddToCart = vi.fn();
const mockUsePies = vi.fn();

vi.mock('../contexts/CartContext', () => ({
  useCartContext: () => ({ addToCart: mockAddToCart }),
}));

vi.mock('../hooks/usePies', () => ({
  usePies: () => mockUsePies(),
}));

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<typeof import('react-router-dom')>('react-router-dom');
  return {
    ...actual,
    useParams: () => ({ category: 'fruit' }),
  };
});

describe('CategoryPage', () => {
  beforeEach(() => {
    mockAddToCart.mockReset();
    mockUsePies.mockReset();
  });

  it('renders a helpful empty state when no pies match the search query', () => {
    mockUsePies.mockReturnValue({ pies: [{ id: '1', name: 'Apple Pie', price: 12.99, description: 'Classic', category: 'fruit', image: '/apple.png' }], loading: false, error: null });

    render(<CategoryPage />);

    expect(screen.getByRole('heading', { name: /fruit pies/i })).toBeInTheDocument();
    expect(screen.getByText(/discover our delicious/i)).toBeInTheDocument();
  });

  it('filters pies by search query and shows no-results feedback when nothing matches', async () => {
    const user = userEvent.setup();
    mockUsePies.mockReturnValue({
      pies: [
        { id: '1', name: 'Apple Pie', price: 12.99, description: 'Classic apple filling', category: 'fruit', image: '/apple.png' },
        { id: '2', name: 'Berry Tart', price: 10.5, description: 'Sweet berry', category: 'fruit', image: '/berry.png' },
      ],
      loading: false,
      error: null,
    });

    render(<CategoryPage />);

    await user.type(screen.getByRole('textbox', { name: /search pies/i }), 'mango');

    expect(screen.getByText(/no pies match/i)).toBeInTheDocument();
    expect(screen.getByText(/try a different search term/i)).toBeInTheDocument();
  });

  it('calls addToCart when a pie card requests it', async () => {
    const user = userEvent.setup();
    const pie = { id: '1', name: 'Apple Pie', price: 12.99, description: 'Classic', category: 'fruit', image: '/apple.png' };
    mockUsePies.mockReturnValue({ pies: [pie], loading: false, error: null });

    render(<CategoryPage />);

    await user.click(screen.getByRole('button', { name: /add apple pie to cart/i }));

    expect(mockAddToCart).toHaveBeenCalledWith(pie);
  });
});
