import React from 'react';

function LoadingSpinner() {
  return (
    <div className="loading-spinner">
      <div className="loading-spinner__circle"></div>
      <span className="loading-spinner__text">Loading...</span>
    </div>
  );
}

export default LoadingSpinner;