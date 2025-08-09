import React from 'react';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';

const BackToBlogs = ({ className = '', variant = 'default' }) => {
  const navigate = useNavigate();

  const getButtonClass = () => {
    switch (variant) {
      case 'error':
        return 'bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-700';
      case 'warning':
        return 'bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-700';
      case 'default':
      default:
        return 'bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 px-4 rounded inline-flex items-center';
    }
  };
  const getSpanClass = () => {
    switch (variant) {
      case 'error':
        return 'mt-4 bg-gray-800 text-white py-2 px-4 rounded hover:bg-gray-700relative group inline-block';
      case 'warning':
        return 'mt-4 relative group inline-block';
      case 'default':
      default:
        return 'mb-2 relative group inline-block';
    }
  };

  return (
    <span className={getSpanClass()}>
      <button
        className={`${getButtonClass()} ${className}`}
        onClick={() => navigate('/')}
      >
        <ChevronLeft className="mr-1" />
      </button>
      <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 hidden group-hover:block bg-black text-white text-sm whitespace-nowrap rounded px-2 py-1 z-10">
        Back to Blogs
      </div>
    </span>
  );
};

BackToBlogs.propTypes = {
  className: PropTypes.string,
  variant: PropTypes.oneOf(['default', 'error', 'warning']),
};

export default BackToBlogs;
