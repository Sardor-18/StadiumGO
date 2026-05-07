import { useState, useEffect } from 'react';
import {
    DollarSign,
    Percent,
    Briefcase,
    ArrowUp,
    CreditCard,
    Building
} from 'lucide-react';

const Revenue = () => {
    const [revenueData, setRevenueData] = useState({
        totalEarnings: 12500,
        platformCommission: 1250,
        netIncome: 11250,
        pendingPayouts: 450
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Revenue & Earnings</h1>
                    <p className="text-gray-500">Track your stadium's financial performance and payouts.</p>
                </div>
                <button className="flex items-center justify-center px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors shadow-sm">
                    Withdraw Funds
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    {/* Revenue Breakdown Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                            <div className="p-2 bg-blue-50 w-fit rounded-lg mb-4 text-blue-600">
                                <DollarSign size={20} />
                            </div>
                            <p className="text-sm font-medium text-gray-500">Total Earnings</p>
                            <h3 className="text-xl font-bold text-gray-900 mt-1">${revenueData.totalEarnings}</h3>
                            <p className="text-xs text-emerald-600 mt-2 flex items-center font-bold">
                                <ArrowUp size={12} className="mr-1" /> 12% vs last month
                            </p>
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                            <div className="p-2 bg-orange-50 w-fit rounded-lg mb-4 text-orange-600">
                                <Percent size={20} />
                            </div>
                            <p className="text-sm font-medium text-gray-500">Platform Fee (10%)</p>
                            <h3 className="text-xl font-bold text-gray-900 mt-1">-${revenueData.platformCommission}</h3>
                            <p className="text-xs text-gray-400 mt-2">Deducted automatically</p>
                        </div>
                        <div className="bg-white p-6 rounded-xl border border-blue-600 shadow-sm relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-1 bg-blue-600 text-white text-[8px] uppercase tracking-widest font-bold px-2 rounded-bl-lg">
                                Your Share
                            </div>
                            <div className="p-2 bg-blue-600 w-fit rounded-lg mb-4 text-white">
                                <Briefcase size={20} />
                            </div>
                            <p className="text-sm font-medium text-gray-500">Net Income</p>
                            <h3 className="text-xl font-bold text-gray-900 mt-1">${revenueData.netIncome}</h3>
                            <p className="text-xs text-blue-600 mt-2 font-bold cursor-pointer hover:underline">View Breakdown</p>
                        </div>
                    </div>

                    {/* Transactions Table */}
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                        <div className="p-4 border-b border-gray-100">
                            <h3 className="font-bold text-gray-900">Recent Transactions</h3>
                        </div>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase">
                                    <tr>
                                        <th className="px-6 py-4">Transaction ID</th>
                                        <th className="px-6 py-4">Source</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4 text-right">Amount</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {[1, 2, 3, 4, 5].map((i) => (
                                        <tr key={i} className="hover:bg-gray-50 transition-colors">
                                            <td className="px-6 py-4">
                                                <span className="text-xs font-mono text-gray-500">TX-902{i}10</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="text-sm font-medium text-gray-900">Booking #BK-78{i}</span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-bold">SUCCESS</span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <span className="text-sm font-bold text-gray-900">$45.00</span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <h3 className="font-bold text-gray-900 mb-4">Payout Method</h3>
                        <div className="p-4 border border-blue-100 bg-blue-50/50 rounded-lg flex items-center mb-4">
                            <div className="p-2 bg-white rounded-md mr-4 shadow-sm">
                                <CreditCard className="text-blue-600" size={24} />
                            </div>
                            <div>
                                <p className="text-sm font-bold text-gray-900">Bank Transfer</p>
                                <p className="text-xs text-gray-500">**** **** 4521</p>
                            </div>
                        </div>
                        <button className="text-sm font-medium text-blue-600 hover:underline">Edit Payout Details</button>
                    </div>

                    <div className="bg-blue-600 p-6 rounded-xl text-white shadow-lg relative overflow-hidden">
                        <div className="relative z-10">
                            <p className="text-sm opacity-80 mb-2">Available for Withdrawal</p>
                            <h2 className="text-3xl font-extrabold mb-6">${revenueData.pendingPayouts}</h2>
                            <div className="bg-white/20 p-3 rounded-lg flex items-center text-xs backdrop-blur-sm">
                                <Building size={16} className="mr-2" />
                                Estimated delivery: 2-3 business days
                            </div>
                        </div>
                        {/* Abstract bubble decor */}
                        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
                        <div className="absolute top-10 -left-10 w-20 h-20 bg-white/10 rounded-full"></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Revenue;
