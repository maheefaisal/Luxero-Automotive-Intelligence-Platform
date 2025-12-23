import React, { useState } from 'react';
import SalesDashboard from './components/SalesDashboard';
import LoyaltyDashboard from './components/LoyaltyDashboard';
import Sidebar from './components/Sidebar';

function App() {
  const [activeTab, setActiveTab] = useState('sales');

  return (
    <div className="flex min-h-screen bg-[#050505]">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 p-8 overflow-y-auto h-screen scrollbar-hide">
        {activeTab === 'sales' ? <SalesDashboard /> : <LoyaltyDashboard />}
      </main>
    </div>
  );
}

export default App;
