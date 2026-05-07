import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { MapPin, Star, Calendar, Clock, CreditCard } from 'lucide-react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const StadiumDetails = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [stadium, setStadium] = useState(null);
    const [loading, setLoading] = useState(true);
    const [bookingDate, setBookingDate] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        const fetchStadium = async () => {
            try {
                const res = await axios.get(`${API}/api/stadiums/${id}/`);
                setStadium(res.data);
            } catch (error) {
                console.error(error);
                setError('Failed to load stadium details');
            } finally {
                setLoading(false);
            }
        };

        fetchStadium();
    }, [id]);

    const handleBooking = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!user) {
            navigate('/login');
            return;
        }

        try {
            const start = new Date(`${bookingDate}T${startTime}`);
            const end = new Date(`${bookingDate}T${endTime}`);
            const durationHours = (end - start) / (1000 * 60 * 60);

            if (durationHours <= 0) {
                setError('End time must be after start time');
                return;
            }

            const totalAmount = durationHours * stadium.price_per_hour;

            await axios.post(`${API}/api/bookings/`, {
                stadium: id,
                time_slot: null,
                total_price: totalAmount,
                status: 'PENDING',
            });

            setSuccess('Booking submitted successfully!');
            setBookingDate('');
            setStartTime('');
            setEndTime('');
        } catch (err) {
            setError(err.response?.data?.message || err.response?.data?.error || 'Booking failed');
        }
    };

    if (loading) return <div className="text-center py-20">Loading...</div>;
    if (!stadium) return <div className="text-center py-20">Stadium not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="h-96 w-full relative">
                    <img
                        src={stadium.image || 'https://images.unsplash.com/photo-1522778119026-d647f0565c6a?auto=format&fit=crop&q=80'}
                        alt={stadium.name}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-full shadow-md font-bold text-primary">
                        ${stadium.price_per_hour}/hr
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 p-8">
                    <div className="md:col-span-2 space-y-6">
                        <div className="flex justify-between items-start">
                            <h1 className="text-3xl font-bold text-gray-900">{stadium.name}</h1>
                            <div className="flex items-center text-yellow-500">
                                <Star size={24} fill="currentColor" />
                                <span className="ml-2 text-xl font-bold">4.5</span>
                            </div>
                        </div>

                        <div className="flex items-center text-gray-500">
                            <MapPin size={20} className="mr-2" />
                            {stadium.location}
                        </div>

                        <div>
                            <h2 className="text-xl font-semibold mb-2">Description</h2>
                            <p className="text-gray-600 leading-relaxed">{stadium.description}</p>
                        </div>

                        {stadium.features && stadium.features.length > 0 && (
                            <div>
                                <h2 className="text-xl font-semibold mb-2">Features</h2>
                                <div className="flex flex-wrap gap-2">
                                    {stadium.features.map((feature, index) => (
                                        <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                            {feature}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="md:col-span-1">
                        <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 sticky top-24">
                            <h3 className="text-lg font-bold mb-4">Book this Stadium</h3>
                            {error && <div className="text-red-500 text-sm mb-4">{error}</div>}
                            {success && <div className="text-green-500 text-sm mb-4">{success}</div>}

                            <form onSubmit={handleBooking} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                    <div className="relative">
                                        <Calendar className="absolute left-3 top-3 text-gray-400" size={16} />
                                        <input
                                            type="date"
                                            required
                                            className="pl-10 w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                                            value={bookingDate}
                                            onChange={(e) => setBookingDate(e.target.value)}
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                                        <div className="relative">
                                            <Clock className="absolute left-3 top-3 text-gray-400" size={16} />
                                            <input
                                                type="time"
                                                required
                                                className="pl-10 w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                                                value={startTime}
                                                onChange={(e) => setStartTime(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                                        <div className="relative">
                                            <Clock className="absolute left-3 top-3 text-gray-400" size={16} />
                                            <input
                                                type="time"
                                                required
                                                className="pl-10 w-full p-2 border border-gray-300 rounded-md focus:ring-primary focus:border-primary"
                                                value={endTime}
                                                onChange={(e) => setEndTime(e.target.value)}
                                            />
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary text-white font-bold py-3 rounded-md hover:bg-green-600 transition flex items-center justify-center"
                                >
                                    <CreditCard size={20} className="mr-2" />
                                    Book Now
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StadiumDetails;
