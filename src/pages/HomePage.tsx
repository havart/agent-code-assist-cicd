/**
 * HomePage Component - Hero carousel, monthly pies, and category links
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { useCartContext } from '../contexts/CartContext';
import { useMonthlyPies } from '../hooks/usePies';
import PieCard from '../components/PieCard/PieCard';
import Hero from '../components/Hero/Hero';
import { LoadingState, ErrorState } from '../components/PageState/PageState';
import { CATEGORIES } from '../utils/categories';
import './HomePage.css';

const HomePage: React.FC = () => {
  const { addToCart } = useCartContext();
  const { pies: monthlyPies, loading, error } = useMonthlyPies();

  if (loading) {
    return <LoadingState />;
  }

  if (error) {
    return (
      <ErrorState
        title="Failed to load pies of the month"
        message={error}
      />
    );
  }

  return (
    <main className="container">
      <Hero />

      <section id="featured" className="featured">
        <h2>Pies of the Month</h2>
        <div className="pies-grid">
          {monthlyPies.map((pie) => (
            <PieCard key={pie.id} pie={pie} onAddToCart={addToCart} />
          ))}
        </div>
      </section>

      <section className="shop-cta">
        <h2>Shop by Category</h2>
        <div className="category-links">
          {CATEGORIES.map((category) => (
            <Link key={category.slug} to={`/${category.slug}`} className="category-link">
              <h3>{category.title}</h3>
              <p>{category.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomePage;
