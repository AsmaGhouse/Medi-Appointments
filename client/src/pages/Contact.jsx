import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Contact Us</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white shadow rounded-lg p-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Get in Touch</h2>
                        <div className="space-y-4">
                            <div className="flex items-center">
                                <Mail className="h-6 w-6 text-primary-600 mr-3" />
                                <span className="text-gray-700">support@medicare.com</span>
                            </div>
                            <div className="flex items-center">
                                <Phone className="h-6 w-6 text-primary-600 mr-3" />
                                <span className="text-gray-700">+1 (555) 123-4567</span>
                            </div>
                            <div className="flex items-center">
                                <MapPin className="h-6 w-6 text-primary-600 mr-3" />
                                <span className="text-gray-700">123 Health St, Medical City, CA 90210</span>
                            </div>
                        </div>
                    </div>
                    <div className="bg-white shadow rounded-lg p-8">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a message</h2>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Name</label>
                                <input type="text" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Email</label>
                                <input type="email" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Message</label>
                                <textarea rows={4} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary-500 focus:ring-primary-500"></textarea>
                            </div>
                            <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
