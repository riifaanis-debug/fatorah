
import React from 'react';
import Invoice from './components/Invoice';

const App: React.FC = () => {
  return (
    <div className="min-h-screen py-4 px-2 md:py-8 md:px-4 flex justify-center bg-gray-100">
      <Invoice />
    </div>
  );
};

export default App;
