import React from 'react';
import { LayoutDashboard, Users, TrendingUp, Package, Star, Settings, LogOut } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
    const menuItems = [
        { id: 'sales', icon: LayoutDashboard, label: 'Performance' },
        { id: 'loyalty', icon: Users, label: 'Customer Experience' }
    ];

    return (
        <div className="w-20 lg:w-64 bg-[#0a0a0a] border-r border-[#1a1a1a] flex flex-col items-center lg:items-start p-6 space-y-8">
            <div className="flex items-center space-x-3 mb-10">
                <div className="w-10 h-10 bg-gradient-to-br from-[#c5a059] to-[#b08d48] rounded-xl flex items-center justify-center">
                    <TrendingUp className="text-black w-6 h-6" />
                </div>
                <span className="hidden lg:block font-bold text-xl gold-gradient-text">LUXERO</span>
            </div>

            <nav className="flex-1 w-full space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`w-full flex items-center space-x-4 p-4 rounded-xl transition-all ${activeTab === item.id
                                ? 'bg-[#c5a059] text-black shadow-lg shadow-[#c5a05944]'
                                : 'text-gray-400 hover:bg-[#1a1a1a] hover:text-[#c5a059]'
                            }`}
                    >
                        <item.icon className="w-6 h-6 shrink-0" />
                        <span className="hidden lg:block font-medium">{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="w-full space-y-2 pt-6 border-t border-[#1a1a1a]">
                <button className="w-full flex items-center space-x-4 p-4 text-gray-500 hover:text-white transition-colors">
                    <Settings className="w-6 h-6 shrink-0" />
                    <span className="hidden lg:block font-medium">Settings</span>
                </button>
                <button className="w-full flex items-center space-x-4 p-4 text-red-500 hover:bg-red-500/10 rounded-xl transition-colors">
                    <LogOut className="w-6 h-6 shrink-0" />
                    <span className="hidden lg:block font-medium">Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
