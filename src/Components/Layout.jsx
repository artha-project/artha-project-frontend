import React, { useState } from 'react';
import Sidebar from './User_Dashbaord/Sidebar';
import Header from './User_Dashbaord/Header';
import { Outlet } from 'react-router-dom';

export default function Layouts() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen bg-[#F5F5FA] flex">
      
      <Sidebar isOpen={sidebarOpen} />

      <div
        className="flex-1 flex flex-col min-h-screen transition-all duration-300"
        style={{ marginLeft: sidebarOpen ? '256px' : '64px' }}
      >
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
        />

        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>

      </div>
    </div>
  );
}