import { useState } from 'react';
import {
    Save,
    MapPin,
    Bell,
    Shield,
    Building2,
    ChevronRight
} from 'lucide-react';

const Settings = () => {
    const [stadiumInfo, setStadiumInfo] = useState({
        name: 'Bernabéu Stadium',
        location: 'Chamartín, Madrid',
        description: 'The home of Real Madrid, available for hire.',
        price_per_hour: 50
    });

    return (
        <div className="max-w-4xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-900">Stadium Settings</h1>
                <p className="text-gray-500">Manage your stadium profile and administrative preferences.</p>
            </div>

            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex items-center bg-gray-50/50">
                    <Building2 className="text-blue-600 mr-3" size={24} />
                    <h3 className="font-bold text-gray-900">Venue Profile</h3>
                </div>
                <div className="p-6 space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Stadium Name</label>
                            <input
                                type="text"
                                value={stadiumInfo.name}
                                onChange={(e) => setStadiumInfo({ ...stadiumInfo, name: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-1">Price per Hour ($)</label>
                            <input
                                type="number"
                                value={stadiumInfo.price_per_hour}
                                onChange={(e) => setStadiumInfo({ ...stadiumInfo, price_per_hour: e.target.value })}
                                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                value={stadiumInfo.location}
                                onChange={(e) => setStadiumInfo({ ...stadiumInfo, location: e.target.value })}
                                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1">Description</label>
                        <textarea
                            rows="3"
                            value={stadiumInfo.description}
                            onChange={(e) => setStadiumInfo({ ...stadiumInfo, description: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none"
                        ></textarea>
                    </div>
                </div>
                <div className="p-6 bg-gray-50 flex items-center justify-end border-t border-gray-100">
                    <button className="flex items-center px-6 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-sm">
                        <Save size={18} className="mr-2" />
                        Save Changes
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between group cursor-pointer hover:border-blue-200 transition-all">
                    <div className="flex items-center">
                        <div className="p-3 bg-purple-50 rounded-lg text-purple-600 mr-4 group-hover:bg-purple-100 transition-colors">
                            <Bell size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900">Notifications</h4>
                            <p className="text-xs text-gray-500">Configure booking alerts</p>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between group cursor-pointer hover:border-blue-200 transition-all">
                    <div className="flex items-center">
                        <div className="p-3 bg-emerald-50 rounded-lg text-emerald-600 mr-4 group-hover:bg-emerald-100 transition-colors">
                            <Shield size={24} />
                        </div>
                        <div>
                            <h4 className="font-bold text-gray-900">Security</h4>
                            <p className="text-xs text-gray-500">Password and roles</p>
                        </div>
                    </div>
                    <ChevronRight size={20} className="text-gray-300 group-hover:text-blue-600 transition-colors" />
                </div>
            </div>
        </div>
    );
};

export default Settings;
