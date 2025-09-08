import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-8 mb-4 text-center">
      <div className="card bg-gradient-to-r from-primary-50 to-primary-100 border border-primary-200">
        <h3 className="font-semibold text-primary-800 mb-2">Financial Wellness Tip</h3>
        <p className="text-primary-700">
          Track your spending habits daily to build better financial awareness and achieve your savings goals!
        </p>
      </div>
      <p className="mt-6 text-sm text-gray-500">
        Personal Finance Manager &copy; {new Date().getFullYear()}
      </p>
    </footer>
  );
};

export default Footer;
