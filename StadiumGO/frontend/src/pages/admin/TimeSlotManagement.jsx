import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Plus,
    Trash2,
    CheckCircle2,
    XCircle,
    Search,
    Filter,
    MoreVertical,
    CalendarClock,
    X
} from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const TimeSlotManagement = () => {
    const [slots, setSlots] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newSlot, setNewSlot] = useState({ date: '', start_time: '', end_time: '' });
    const [loading, setLoading] = useState(true);

    const fetchSlots = async () => {
        try {
            const res = await axios.get(`${API}/api/admin/timeslots/`);
            setSlots(res.data);
        } catch (error) {
            console.error('Failed to fetch slots:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSlots();
    }, []);

    const toggleStatus = async (id, currentStatus) => {
        const newStatus = currentStatus === 'AVAILABLE' ? 'UNAVAILABLE' : 'AVAILABLE';
        try {
            await axios.patch(`${API}/api/admin/timeslots/${id}/`, { status: newStatus });
            setSlots(slots.map(slot =>
                slot.id === id ? { ...slot, status: newStatus } : slot
            ));
        } catch (error) {
            console.error('Failed to update slot:', error);
        }
    };

    const deleteSlot = async (id) => {
        try {
            await axios.delete(`${API}/api/admin/timeslots/${id}/`);
            setSlots(slots.filter(slot => slot.id !== id));
        } catch (error) {
            console.error('Failed to delete slot:', error);
        }
    };

    const handleSaveSlot = async () => {
        if (!newSlot.date || !newSlot.start_time || !newSlot.end_time) return;

        try {
            const stadiumRes = await axios.get(`${API}/api/admin/stadium/`);
            const stadiums = stadiumRes.data;
            if (stadiums.length === 0) {
                alert('No stadium found. Please create a stadium first.');
                return;
            }

            const payload = {
                stadium: stadiums[0].id,
                start_time: `${newSlot.date}T${newSlot.start_time}:00Z`,
                end_time: `${newSlot.date}T${newSlot.end_time}:00Z`,
                status: 'AVAILABLE',
            };

            await axios.post(`${API}/api/admin/timeslots/`, payload);
            setIsModalOpen(false);
            setNewSlot({ date: '', start_time: '', end_time: '' });
            fetchSlots();
        } catch (error) {
            console.error('Failed to create slot:', error);
        }
    };

    if (loading) return <div className="text-center py-20">Loading...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Time Slot Management</h1>
                    <p className="text-gray-500">Manage your stadium's availability and schedule.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm"
                >
                    <Plus size={18} className="mr-2" />
                    Add New Slot
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="relative flex-grow max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search slots..."
                            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
                        />
                    </div>
                    <div className="flex items-center space-x-2">
                        <button className="flex items-center px-3 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors text-sm">
                            <Filter size={16} className="mr-2" />
                            Filter
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-50 text-gray-500 text-xs font-bold uppercase tracking-wider">
                                <th className="px-6 py-4">Date & Time</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Booked</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {slots.map((slot) => (
                                <tr key={slot.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="text-sm font-semibold text-gray-900">
                                                {new Date(slot.start_time).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}
                                            </span>
                                            <span className="text-xs text-gray-500">
                                                {new Date(slot.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                                                {new Date(slot.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button
                                            onClick={() => !slot.is_booked && toggleStatus(slot.id, slot.status)}
                                            disabled={slot.is_booked}
                                            className={`flex items-center px-3 py-1 rounded-full text-xs font-bold transition-all ${slot.status === 'AVAILABLE'
                                                    ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                } ${slot.is_booked ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                                        >
                                            {slot.status === 'AVAILABLE' ? <CheckCircle2 size={14} className="mr-1" /> : <XCircle size={14} className="mr-1" />}
                                            {slot.status}
                                        </button>
                                    </td>
                                    <td className="px-6 py-4">
                                        {slot.is_booked ? (
                                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-lg text-[10px] font-bold uppercase tracking-wider">
                                                Yes
                                            </span>
                                        ) : (
                                            <span className="text-gray-400 text-xs">-</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end space-x-2">
                                            <button
                                                onClick={() => deleteSlot(slot.id)}
                                                disabled={slot.is_booked}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                                                title="Delete slot"
                                            >
                                                <Trash2 size={18} />
                                            </button>
                                            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-all">
                                                <MoreVertical size={18} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {slots.length === 0 && (
                    <div className="p-12 text-center">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <CalendarClock size={32} className="text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900">No slots found</h3>
                        <p className="text-gray-500 max-w-xs mx-auto mt-1">Start by adding some time slots for your stadium to become bookable.</p>
                    </div>
                )}
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm">
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-gray-800">Add New Slot</h3>
                            <button onClick={() => setIsModalOpen(false)} className="p-1 hover:bg-gray-100 rounded-full">
                                <X size={20} className="text-gray-500" />
                            </button>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-1">Date</label>
                                <input
                                    type="date"
                                    value={newSlot.date}
                                    onChange={(e) => setNewSlot({ ...newSlot, date: e.target.value })}
                                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">Start Time</label>
                                    <input
                                        type="time"
                                        value={newSlot.start_time}
                                        onChange={(e) => setNewSlot({ ...newSlot, start_time: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-1">End Time</label>
                                    <input
                                        type="time"
                                        value={newSlot.end_time}
                                        onChange={(e) => setNewSlot({ ...newSlot, end_time: e.target.value })}
                                        className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                                    />
                                </div>
                            </div>
                        </div>
                        <div className="p-6 bg-gray-50 flex items-center justify-end space-x-3">
                            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 text-gray-600 font-medium hover:bg-gray-100 rounded-lg transition-colors">Cancel</button>
                            <button onClick={handleSaveSlot} className="px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-sm">Save Slot</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default TimeSlotManagement;
