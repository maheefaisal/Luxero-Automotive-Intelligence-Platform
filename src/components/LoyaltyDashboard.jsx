import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    PieChart, Pie, Cell, LineChart, Line, ScatterChart, Scatter, ZAxis
} from 'recharts';
import { Crown, Heart, Target, Sparkles, Star, Users, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { generatePDF } from '../utils/pdfGenerator';

const segmentationData = [
    { name: 'Ultra HNWI', value: 15, color: '#c5a059' },
    { name: 'Legacy Elite', value: 35, color: '#a0a0a0' },
    { name: 'Emergent Affluent', value: 50, color: '#404040' },
];

const campaignData = [
    { name: 'Monaco Private', roi: 12.4, reach: 45000, spend: 200000 },
    { name: 'Aspen Winter', roi: 8.2, reach: 38000, spend: 150000 },
    { name: 'Tokyo Tech', roi: 15.1, reach: 62000, spend: 250000 },
    { name: 'Swiss Alpine', roi: 9.8, reach: 25000, spend: 120000 },
    { name: 'Dubai Horizon', roi: 18.5, reach: 85000, spend: 400000 },
];

const StatCard = ({ title, value, detail, icon: Icon }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-6 flex flex-col justify-between"
    >
        <div className="flex items-start justify-between">
            <div>
                <p className="text-gray-400 text-sm font-medium">{title}</p>
                <h3 className="text-3xl font-bold mt-1 text-white">{value}</h3>
            </div>
            <div className="p-3 bg-[#c5a0591a] rounded-xl">
                <Icon className="text-[#c5a059] w-6 h-6" />
            </div>
        </div>
        <p className="mt-4 text-xs text-[#c5a059] font-semibold tracking-wider uppercase">{detail}</p>
    </motion.div>
);

const LoyaltyDashboard = () => {
    const [isGenerating, setIsGenerating] = React.useState(false);

    const handleDownload = async () => {
        setIsGenerating(true);
        await generatePDF('loyalty-dashboard-report', 'Luxero_Experience_Report');
        setIsGenerating(false);
    };

    return (
        <div id="loyalty-dashboard-report" className="space-y-8 animate-fade-in p-4 bg-[#050505]">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                <div>
                    <h1 className="text-4xl font-bold gold-gradient-text uppercase tracking-tighter">Client Experience</h1>
                    <p className="text-gray-400 mt-2">Elevating relationships through bespoke insights.</p>
                </div>
                <div className="flex space-x-3">
                    <button className="px-6 py-2 border border-[#c5a059] text-[#c5a059] rounded-lg hover:bg-[#c5a05911] transition-all font-semibold">View VIP List</button>
                    <button
                        onClick={handleDownload}
                        disabled={isGenerating}
                        className="btn-gold flex items-center space-x-2"
                    >
                        {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                        <span>{isGenerating ? 'Generating...' : 'Launch Campaign'}</span>
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="VIP Retention" value="94.2%" detail="Top 1% segment focus" icon={Crown} />
                <StatCard title="CLV Average" value="$385k" detail="12% YoY Increase" icon={Star} />
                <StatCard title="Active Members" value="4.8k" detail="Exclusive Circle" icon={Users} />
                <StatCard title="NPS Score" value="88" detail="Global Benchmark" icon={Heart} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-8"
                >
                    <h3 className="text-xl font-bold mb-8 uppercase tracking-tight flex items-center gap-3">
                        <Target className="w-5 h-5 text-[#c5a059]" />
                        Segmentation Strategy
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={segmentationData} layout="vertical" margin={{ left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" horizontal={false} />
                                <XAxis type="number" hide />
                                <YAxis dataKey="name" type="category" stroke="#a0a0a0" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    cursor={{ fill: '#1a1a1a' }}
                                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '8px' }}
                                />
                                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                                    {segmentationData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} />
                                    ))}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="glass-card p-8"
                >
                    <h3 className="text-xl font-bold mb-8 uppercase tracking-tight flex items-center gap-3">
                        <Sparkles className="w-5 h-5 text-[#c5a059]" />
                        Campaign Performance
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#1a1a1a" />
                                <XAxis type="number" dataKey="spend" name="Spend" unit="$" stroke="#525252" fontSize={12} />
                                <YAxis type="number" dataKey="roi" name="ROI" unit="x" stroke="#525252" fontSize={12} />
                                <ZAxis type="number" dataKey="reach" range={[100, 1000]} name="Reach" />
                                <Tooltip
                                    cursor={{ strokeDasharray: '3 3' }}
                                    contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #1a1a1a', borderRadius: '8px' }}
                                />
                                <Scatter name="Campaigns" data={campaignData} fill="#c5a059" />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8"
            >
                <h3 className="text-xl font-bold mb-6 uppercase tracking-tight">Recent High-Value Engagements</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-[#1a1a1a]">
                                <th className="pb-4 font-semibold text-gray-500 text-sm">Client Identity</th>
                                <th className="pb-4 font-semibold text-gray-500 text-sm">Status</th>
                                <th className="pb-4 font-semibold text-gray-500 text-sm">Intent Score</th>
                                <th className="pb-4 font-semibold text-gray-500 text-sm">Next Step</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#1a1a1a]">
                            {[
                                { name: 'X. Arnault', status: 'Elite Gold', score: 98, next: 'Bespoke Consultation' },
                                { name: 'The Royal Office of UAE', status: 'Sovereign', score: 95, next: 'Fleet Personalization' },
                                { name: 'E. Musk (Family)', status: 'Legacy Elite', score: 92, next: 'Private Preview' },
                                { name: "S. O'Connor", status: 'Elite Platinum', score: 89, next: 'Anniversary Gift Set' },
                            ].map((client, idx) => (
                                <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                                    <td className="py-4 font-medium">{client.name}</td>
                                    <td className="py-4 text-sm"><span className="px-2 py-1 rounded bg-[#c5a05922] text-[#c5a059] border border-[#c5a05933]">{client.status}</span></td>
                                    <td className="py-4 font-bold">{client.score}</td>
                                    <td className="py-4 text-sm text-gray-400">{client.next}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
};

export default LoyaltyDashboard;
