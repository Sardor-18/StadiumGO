const Footer = () => {
    return (
        <footer className="bg-gray-800 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <span className="text-2xl font-bold text-primary">StadiumGO</span>
                        <p className="mt-2 text-gray-400">Book your favorite stadium in seconds.</p>
                    </div>
                    <div className="flex space-x-6">
                        <a href="#" className="text-gray-400 hover:text-white">About</a>
                        <a href="#" className="text-gray-400 hover:text-white">Contact</a>
                        <a href="#" className="text-gray-400 hover:text-white">Privacy</a>
                        <a href="#" className="text-gray-400 hover:text-white">Terms</a>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-700 pt-8 text-center text-gray-400">
                    &copy; 2026 StadiumGO. All rights reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
