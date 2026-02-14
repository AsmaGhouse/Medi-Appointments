const Privacy = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Privacy Policy</h1>
                <div className="bg-white shadow rounded-lg p-8 prose prose-blue max-w-none">
                    <p>Last updated: February 14, 2026</p>
                    <h3>1. Information We Collect</h3>
                    <p>We collect information you provide directly to us, such as when you create an account, book an appointment, or contact us for support.</p>
                    <h3>2. How We Use Your Information</h3>
                    <p>We use the information we collect to provide, maintain, and improve our services, including to process transactions and send you related information.</p>
                    <h3>3. Data Security</h3>
                    <p>We implement appropriate technical and organizational measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.</p>
                </div>
            </div>
        </div>
    );
};

export default Privacy;
