const About = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">About Us</h1>
                <div className="bg-white shadow rounded-lg p-8">
                    <p className="text-lg text-gray-700 mb-6">
                        Welcome to MediCare! We are dedicated to providing the best healthcare experience for patients and doctors alike.
                        Our mission is to simplify healthcare access and management through technology.
                    </p>
                    <p className="text-lg text-gray-700">
                        Founded in 2024, MediCare connects patients with top-rated medical professionals, ensuring seamless appointment booking and health record management.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default About;
