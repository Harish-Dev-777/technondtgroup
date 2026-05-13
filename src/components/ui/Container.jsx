import React from 'react';

/**
 * A reusable container component that maintains consistent horizontal padding
 * and maximum width across the application.
 */
const Container = ({ children, className = "", clean = false }) => {
  return (
    <div className={`container mx-auto ${clean ? '' : 'px-6 md:px-12 lg:px-16'} ${className}`}>
      {children}
    </div>
  );
};

export default Container;
