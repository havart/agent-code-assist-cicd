/**
 * EmptyState - Reusable empty content card with CTA
 */

import React from 'react';
import { Link } from 'react-router-dom';
import './EmptyState.css';

interface EmptyStateProps {
  pageTitle: string;
  heading: string;
  message: string;
  actionLabel: string;
  actionTo: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  pageTitle,
  heading,
  message,
  actionLabel,
  actionTo,
}) => (
  <main className="container">
    <div className="empty-state-page">
      <h1>{pageTitle}</h1>
      <div className="empty-state-card">
        <h2>{heading}</h2>
        <p>{message}</p>
        <Link to={actionTo} className="btn-primary">
          {actionLabel}
        </Link>
      </div>
    </div>
  </main>
);

export default EmptyState;
