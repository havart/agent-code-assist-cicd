/**
 * PageState - Shared loading and error UI for data-fetching pages
 */

import React from 'react';

interface LoadingStateProps {
  message?: string;
}

interface ErrorStateProps {
  title: string;
  message: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({ message = 'Loading...' }) => (
  <div className="loading-container">
    <div className="loading-spinner">{message}</div>
  </div>
);

export const ErrorState: React.FC<ErrorStateProps> = ({ title, message }) => (
  <div className="error-container">
    <h2>{title}</h2>
    <p>{message}</p>
  </div>
);
