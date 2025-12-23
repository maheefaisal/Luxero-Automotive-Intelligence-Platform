import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    AreaChart, Area, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { TrendingUp, CreditCard, ShoppingBag, MapPin, ArrowUpRight, ArrowDownRight, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { generatePDF } from '../utils/pdfGenerator';

const salesData = [
    { name: 'Jan', value: 4200 },
    { name: 'Feb', value: 3800 },
    { name: 'Mar', value: 5100 },
    { name: 'Apr', value: 4600 },
    { name: 'May', value: 5900 },
    { name: 'Jun', value: 6800 },
];

const modelSales = [
    { name: 'Phantom X', value: 45 },
    { name: 'Seraphim', value: 30 },
    { name: 'Celestial G6', value: 25 },
];

const COLORS = ['#c5a059', '#a0a0a0', '#404040'];

const StatCard = ({ title, value, change, icon: Icon, isPositive }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 flex flex-col space-y-2"
    >
        <div className="flex items-center justify-between">
            <div className="p-3 bg-[#c5a0591a] rounded-lg">
                <Icon className="text-[#c5a059] w-6 h-6" />
            </div>
            <div className={`flex items-center space-x-1 ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
                {isPositive ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                <span className="text-sm font-medium">{change}%</span>
            </div>
        </div>
        <div className="mt-4">
            <p className="text-gray-400 text-sm font-medium">{title}</p>
            <h3 className="text-2xl font-bold mt-1">{value}</h3>
        </div>
    </motion.div>
);

const SalesDashboard = () => {
    const [isGenerating, setIsGenerating] = React.useState(false);

    const handleDownload = async () => {
        setIsGenerating(true);
        await generatePDF('sales-dashboard-report', 'Luxero_Performance_Report');
        setIsGenerating(false);
    };

    return (
        <div id="sales-dashboard-report" className="space-y-8 animate-fade-in p-4 bg-[#050505]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold gold-gradient-text uppercase tracking-tighter">Performance Overview</h1>
                    <p className="text-gray-400 mt-2">Real-time analytics for your global luxury network.</p>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="text-right">
                        <p className="text-xs text-gray-500 uppercase tracking-widest">Global Ranking</p>
                        <p className="text-xl font-bold text-white">#1 Pinnacle Network</p>
                    </div>
                    <div className="h-10 w-[1px] bg-[#1a1a1a]"></div>
                    <button
                        onClick={handleDownload}
                        disabled={isGenerating}
                        className="btn-gold flex items-center space-x-2"
                    >
                        {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                        <span>{isGenerating ? 'Generating...' : 'Download Report'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value="$84.2M" change="12.5" icon={TrendingUp} isPositive={true} />
                <StatCard title="Units Delivered" value="1,248" change="8.2" icon={ShoppingBag} isPositive={true} />
                <StatCard title="Financing Rate" value="68.4%" change="2.1" icon={CreditCard} isPositive={false} />
                <StatCard title="Showroom Activity" value="45.1k" change="4.6" icon={MapPin} isPositive={true} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-6 lg:col-span-2"
                >
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-xl font-bold uppercase tracking-tight">Revenue Stream</h3>
                        <div className="flex items-center space-x-4">
                            <span className="flex items-center space-x-2 text-sm text-gray-400">
                                <span className="w-2 h-2 rounded-full bg-[#c5a059]"></span>
                                <span>Current Year</span>
                            </span>
                        </div>
                    </div>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={salesData}>
                                <defs>
                                    <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#c5a059" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#c5a059" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" vertical={false} />
                                <XAxis dataKey="name" stroke="#525252" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#525252" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '8px' }}
                                    itemStyle={{ color: '#c5a059' }}
                                />
                                <Area type="monotone" dataKey="value" stroke="#c5a059" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-6"
                >
                    <h3 className="text-xl font-bold mb-8 uppercase tracking-tight">Model Distribution</h3>
                    <div className="h-[250px] w-full relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={modelSales}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={8}
                                    dataKey="value"
                                >
                                    {modelSales.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '8px' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                            <p className="text-2xl font-bold">1.2k</p>
                            <p className="text-[10px] text-gray-500 uppercase">Units</p>
                        </div>
                    </div>
                    <div className="mt-6 space-y-3">
                        {modelSales.map((item, index) => (
                            <div key={item.name} className="flex items-center justify-between">
                                <div className="flex items-center space-x-2">
                                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                                    <span className="text-sm text-gray-400">{item.name}</span>
                                </div>
                                <span className="text-sm font-bold">{item.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default SalesDashboard;
