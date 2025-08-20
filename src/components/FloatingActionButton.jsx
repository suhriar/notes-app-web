import React from 'react';
import { Link } from 'react-router-dom';
import { FiPlus } from 'react-icons/fi';

function FloatingActionButton() {
  return (
    <div className="homepage__action">
      <Link to="/notes/new" className="action">
        <FiPlus />
      </Link>
    </div>
  );
}

export default FloatingActionButton;