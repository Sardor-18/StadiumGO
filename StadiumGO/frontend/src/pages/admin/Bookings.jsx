import { useState, useEffect } from 'react';
import {
    Search,
    Filter,
    Download,
    Eye,
    Mail,
    Phone
} from 'lucide-react';

const Bookings = () => {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        // Mock data
        setBookings([
            {
                id: 'BK-7821',
                user: 'John Doe',
                email: 'john@example.com',
                phone: '+1 234 567 890',
                date: '2026-02-18',
                time: '06:00 PM - 07:00 PM',
                status: 'CONFIRMED',
                payment: 'PAID',
                amount: 50
            },
            {
                id: 'BK-7822',
                user: 'Jane Smith',
                email: 'jane@example.com',
                phone: '+1 234 567 891',
                date: '2026-02-18',
                time: '07:00 PM - 08:00 PM',
                status: 'PENDING',
                payment: 'UNPAID',
                amount: 50
            },
            {
                id: 'BK-7823',
                user: 'Robert Brown',
                email: 'rob@example.com',
                phone: '+1 234 567 892',
                date: '2026-02-19',
                time: '04:00 PM - 05:00 PM',
                status: 'CONFIRMED',
                payment: 'PAID',
                amount: 50
            },
        ]);
    }, []);

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Bookings History</h1>
                    <p className="text-gray-500">View and manage all stadium reservations.</p>
                </div>
                <button className="flex items-center justify-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg font-medium hover:bg-blue-50 transition-colors">
                    <Download size={18} className="mr-2" />
                    Export Reports
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="relative flex-grow max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by name, ID or email..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
                        />
                    </div>
                    <div className="flex items-center space-x-2">
                        <select className="px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-gray-600 text-sm outline-none focus:ring-2 focus:ring-blue-500">
                            <option>All Status</option>
                            <option>Confirmed</option>
                            <option>Pending</option>
                            <option>Cancelled</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                                <th className="px-6 py-4">Booking ID</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Schedule</th>
                                <th className="px-6 py-4">Payment</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <span className="text-sm font-bold text-blue-600">{booking.id}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold text-gray-900">{booking.user}</span>
                                            <div className="flex items-center space-x-2 mt-1">
                                                <Mail size={12} className="text-gray-400" />
                                                <span className="text-[10px] text-gray-500">{booking.email}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col text-xs">
                                            <span className="text-gray-900 font-medium">{booking.date}</span>
                                            <span className="text-gray-500">{booking.time}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${booking.payment === 'PAID' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'
                                            }`}>
                                            {booking.payment}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className={`w-2 h-2 rounded-full mr-2 ${booking.status === 'CONFIRMED' ? 'bg-emerald-500' : booking.status === 'PENDING' ? 'bg-orange-500' : 'bg-red-500'
                                                }`}></div>
                                            <span className="text-sm text-gray-700">{booking.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all">
                                            <Eye size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Bookings;
