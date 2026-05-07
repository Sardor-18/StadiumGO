import { useEffect, useState } from 'react';
import axios from 'axios';
import { MapPin, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const Stadiums = () => {
    const [stadiums, setStadiums] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStadiums = async () => {
            try {
                const res = await axios.get(`${API}/api/stadiums/`);
                setStadiums(res.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };

        fetchStadiums();
    }, []);

    if (loading) return <div className="text-center py-20">Loading...</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">All Stadiums</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {stadiums.map((stadium) => (
                    <div key={stadium.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300 flex flex-col">
                        <div className="h-48 bg-gray-200">
                            <img
                                src={stadium.image || 'https://images.unsplash.com/photo-1522778119026-d647f0565c6a?auto=format&fit=crop&q=80'}
                                alt={stadium.name}
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div className="p-6 flex-1 flex flex-col">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold">{stadium.name}</h3>
                                <div className="flex items-center text-yellow-500">
                                    <Star size={16} fill="currentColor" />
                                    <span className="ml-1 text-sm font-medium">4.5</span>
                                </div>
                            </div>
                            <div className="flex items-center text-gray-500 mb-4 text-sm">
                                <MapPin size={16} className="mr-1" />
                                {stadium.location}
                            </div>
                            <p className="text-gray-600 mb-4 line-clamp-2">{stadium.description}</p>
                            <div className="mt-auto flex justify-between items-center">
                                <span className="text-primary font-bold text-lg">${stadium.price_per_hour}/hr</span>
                                <Link to={`/stadiums/${stadium.id}`} className="text-primary hover:text-green-700 font-medium">View Details</Link>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {stadiums.length === 0 && (
                <div className="text-center text-gray-500 py-12">
                    No stadiums found. Be the first to add one!
                </div>
            )}
        </div>
    );
};

export default Stadiums;
