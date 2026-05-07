import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    TrendingUp,
    BookOpen,
    DollarSign,
    Wallet,
    ArrowUpRight,
    ArrowDownRight,
    Calendar
} from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const Dashboard = () => {
    const [stats, setStats] = useState({
        today_revenue: 0,
        monthly_revenue: 0,
        total_bookings: 0,
        platform_commission: 0,
        net_income: 0
    });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await axios.get(`${API}/api/admin/statistics/`);
                setStats(res.data);
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            }
        };
        fetchStats();
    }, []);

    const cards = [
        {
            title: 'Today Revenue',
            value: `$${stats.today_revenue}`,
            change: '+12.5%',
            isPositive: true,
            icon: <DollarSign className="text-blue-600" />,
            bgColor: 'bg-blue-50'
        },
        {
            title: 'Monthly Revenue',
            value: `$${stats.monthly_revenue}`,
            change: '+8.2%',
            isPositive: true,
            icon: <TrendingUp className="text-emerald-600" />,
            bgColor: 'bg-emerald-50'
        },
        {
            title: 'Total Bookings',
            value: stats.total_bookings,
            change: '+5.4%',
            isPositive: true,
            icon: <BookOpen className="text-purple-600" />,
            bgColor: 'bg-purple-50'
        },
        {
            title: 'Net Income',
            value: `$${stats.net_income}`,
            change: '+10.1%',
            isPositive: true,
            icon: <Wallet className="text-orange-600" />,
            bgColor: 'bg-orange-50'
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
                    <p className="text-gray-500">Welcome back, here's what's happening at your stadium.</p>
                </div>
                <div className="flex items-center space-x-2 bg-white p-2 rounded-lg shadow-sm border border-gray-100">
                    <Calendar size={18} className="text-gray-500" />
                    <span className="text-sm font-medium text-gray-700">{new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, index) => (
                    <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-3 rounded-lg ${card.bgColor}`}>
                                {card.icon}
                            </div>
                            <div className={`flex items-center text-sm font-medium ${card.isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
                                {card.isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                                <span className="ml-1">{card.change}</span>
                            </div>
                        </div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">{card.title}</p>
                            <h3 className="text-2xl font-bold text-gray-900 mt-1">{card.value}</h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Recent Bookings</h3>
                        <button className="text-blue-600 text-sm font-medium hover:underline">View All</button>
                    </div>
                    <div className="space-y-4">
                        {stats.total_bookings === 0 ? (
                            <p className="text-gray-400 text-center py-8">No bookings yet</p>
                        ) : (
                            [1, 2, 3].map((item) => (
                                <div key={item} className="flex items-center justify-between p-4 border border-gray-50 rounded-lg hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center">
                                        <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-600 mr-4">
                                            JD
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900">John Doe</h4>
                                            <p className="text-xs text-gray-500">18 Feb 2026, 06:00 PM</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold text-gray-900">$50.00</p>
                                        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-700 rounded-full">
                                            Paid
                                        </span>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-center items-center">
                    <h3 className="text-lg font-bold text-gray-900 self-start mb-6">Revenue Trend</h3>
                    <div className="w-full h-48 bg-blue-50/50 rounded-lg border border-dashed border-blue-200 flex items-center justify-center text-blue-400 italic">
                        Revenue visualization chart will appear here
                    </div>
                    <div className="mt-6 grid grid-cols-7 w-full gap-2">
                        {[4, 6, 8, 5, 9, 7, 6].map((h, i) => (
                            <div key={i} className="flex flex-col items-center">
                                <div className="w-full bg-blue-200 rounded-t-sm" style={{ height: `${h * 10}px` }}></div>
                                <span className="text-[10px] text-gray-400 mt-2 uppercase">Day {i + 1}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
