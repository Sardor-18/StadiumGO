import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const Home = () => {
    const [featured, setFeatured] = useState([]);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                const res = await axios.get(`${API}/api/stadiums/`);
                setFeatured(res.data.slice(0, 3));
            } catch (error) {
                console.error('Failed to load featured stadiums:', error);
            }
        };
        fetchFeatured();
    }, []);

    return (
        <div className="flex flex-col min-h-screen">
            <section className="relative bg-gray-900 text-white py-20 lg:py-32 overflow-hidden">
                <div className="absolute inset-0 bg-cover bg-center opacity-40" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1522778119026-d647f0565c6a?auto=format&fit=crop&q=80')" }}></div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6"
                    >
                        Find & Book the <span className="text-primary">Perfect Stadium</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto"
                    >
                        Play football, basketball, tennis and more. Book instantly with StadiumGO.
                    </motion.p>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <Link to="/stadiums" className="bg-primary text-white font-bold py-4 px-8 rounded-full text-lg hover:bg-green-600 transition shadow-lg transform hover:scale-105">
                            Book Now
                        </Link>
                    </motion.div>
                </div>
            </section>

            <section className="py-16 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Featured Stadiums</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featured.length > 0 ? (
                            featured.map((stadium) => (
                                <div key={stadium.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
                                    <div className="h-48 bg-gray-300">
                                        <img
                                            src={stadium.image || 'https://images.unsplash.com/photo-1522778119026-d647f0565c6a?auto=format&fit=crop&q=80'}
                                            alt={stadium.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-6">
                                        <h3 className="text-xl font-bold mb-2">{stadium.name}</h3>
                                        <p className="text-gray-600 mb-4">Location: {stadium.location}</p>
                                        <div className="flex justify-between items-center">
                                            <span className="text-primary font-bold text-lg">${stadium.price_per_hour}/hr</span>
                                            <Link to={`/stadiums/${stadium.id}`} className="text-primary hover:underline font-medium">View Details</Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            [1, 2, 3].map((i) => (
                                <div key={i} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition duration-300">
                                    <div className="h-48 bg-gray-200 animate-pulse"></div>
                                    <div className="p-6">
                                        <div className="h-6 bg-gray-200 rounded w-3/4 mb-2 animate-pulse"></div>
                                        <div className="h-4 bg-gray-200 rounded w-1/2 mb-4 animate-pulse"></div>
                                        <div className="flex justify-between items-center">
                                            <div className="h-5 bg-gray-200 rounded w-20 animate-pulse"></div>
                                            <Link to="/stadiums" className="text-primary hover:underline font-medium">Browse All</Link>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
