import { Link } from 'react-router-dom';
import { Calendar, Shield, Clock } from 'lucide-react';
import { useState, useEffect } from 'react';

const Home = () => {
    const images = [
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=2953&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=2953&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&q=80&w=2940&ixlib=rb-4.0.3",
        "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&q=80&w=2953&ixlib=rb-4.0.3"
    ];

    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % images.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="flex flex-col min-h-[calc(100vh-64px)]">
            {/* Hero Section */}
            <header className="relative bg-primary-900 text-white min-h-screen flex items-center px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    {images.map((img, index) => (
                        <img
                            key={img}
                            src={img}
                            alt={`Hospital Background ${index + 1}`}
                            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${index === currentImage ? 'opacity-100' : 'opacity-0'
                                }`}
                        />
                    ))}
                    <div className="absolute inset-0 bg-black/50"></div>
                </div>
                <div className="relative z-10 max-w-7xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-white drop-shadow-md">
                        Your Health, Our Priority
                    </h1>
                    <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 drop-shadow-md">
                        Book appointments with top-rated doctors, manage your health records, and access premium healthcare services with ease.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link
                            to="/register"
                            className="px-8 py-3 bg-white text-primary-700 font-bold rounded-full shadow-lg hover:bg-gray-100 transition-transform transform hover:scale-105"
                        >
                            Get Started
                        </Link>
                        <Link
                            to="/login"
                            className="px-8 py-3 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white/10 transition-colors"
                        >
                            Log In
                        </Link>
                    </div>
                </div>
            </header>

            {/* Features Section */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50 flex-grow">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose MediCare?</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">
                            We provide the best healthcare experience with our advanced appointment management system.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                                <Calendar className="w-6 h-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Easy Scheduling</h3>
                            <p className="text-gray-600">
                                Book appointments instantly with your preferred doctors at your convenient time.
                            </p>
                        </div>

                        {/* Feature 2 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                                <Shield className="w-6 h-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Secure Records</h3>
                            <p className="text-gray-600">
                                Your medical history and personal data are protected with enterprise-grade security.
                            </p>
                        </div>

                        {/* Feature 3 */}
                        <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-6">
                                <Clock className="w-6 h-6 text-primary-600" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">24/7 Support</h3>
                            <p className="text-gray-600">
                                Our support team is available round the clock to assist you with any queries.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    <div className="col-span-1 md:col-span-2">
                        <span className="text-2xl font-bold text-white tracking-tight">MediCare</span>
                        <p className="mt-4 max-w-sm">
                            Making healthcare accessible and efficient for everyone. Join us in building a healthier future.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link to="/" className="hover:text-primary-400">Home</Link></li>
                            <li><Link to="/about" className="hover:text-primary-400">About Us</Link></li>
                            <li><Link to="/contact" className="hover:text-primary-400">Contact</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-4">Legal</h4>
                        <ul className="space-y-2">
                            <li><Link to="/privacy" className="hover:text-primary-400">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-primary-400">Terms of Service</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-800 pt-8 text-sm text-center">
                    &copy; 2024 MediCare. All rights reserved.
                </div>
            </footer>
        </div>
    );
};
export default Home;
