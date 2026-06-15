/**
 * CategoryPage Component - Category listing with search
 */

import React, { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useCartContext } from '../contexts/CartContext';
import { usePies } from '../hooks/usePies';
import PieCard from '../components/PieCard/PieCard';
import SearchBar from '../components/SearchBar/SearchBar';
import { LoadingState, ErrorState } from '../components/PageState/PageState';
import { getCategoryTitle, isPieCategory } from '../utils/categories';
import { filterPiesByQuery } from '../utils/pieFilters';
import './CategoryPage.css';

const CategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const { addToCart } = useCartContext();
  const [searchQuery, setSearchQuery] = useState('');

  const { pies, loading, error } = usePies(
    isPieCategory(category) ? category : undefined
  );

  const categoryTitle = getCategoryTitle(category);
  const filteredPies = useMemo(
    () => filterPiesByQuery(pies, searchQuery),
    [pies, searchQuery]
  );

  if (loading) {
    return <LoadingState message="Loading pies..." />;
  }

  if (error) {
    return <ErrorState title="Failed to load pies" message={error} />;
  }

  return (
    <main className="container">
      <section className="page-header">
        <h1>{categoryTitle}</h1>
        <p>Discover our delicious {categoryTitle.toLowerCase()}</p>
      </section>

      <section className="search-section">
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder={`Search ${categoryTitle.toLowerCase()}...`}
        />
      </section>

      <section className="pies-section">
        <div className="pies-grid">
          {filteredPies.length === 0 ? (
            <div className="no-results">
              <h3>No pies found</h3>
              <p>
                {searchQuery
                  ? `No pies match "${searchQuery}". Try a different search term.`
                  : 'No pies available in this category.'}
              </p>
            </div>
          ) : (
            filteredPies.map((pie) => (
              <PieCard key={pie.id} pie={pie} onAddToCart={addToCart} />
            ))
          )}
        </div>
      </section>
    </main>
  );
};

export default CategoryPage;
