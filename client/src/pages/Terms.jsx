const Terms = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-8">Terms of Service</h1>
                <div className="bg-white shadow rounded-lg p-8 prose prose-blue max-w-none">
                    <p>Last updated: February 14, 2026</p>
                    <h3>1. Acceptance of Terms</h3>
                    <p>By accessing or using our services, you agree to be bound by these Terms of Service and all applicable laws and regulations.</p>
                    <h3>2. Use of Services</h3>
                    <p>You may use our services only for lawful purposes and in accordance with these Terms. You agree not to use the services in any way that violates any applicable federal, state, local, or international law.</p>
                    <h3>3. Termination</h3>
                    <p>We reserve the right to terminate or suspend your account and access to the services immediately, without prior notice or liability, for any reason whatsoever.</p>
                </div>
            </div>
        </div>
    );
};

export default Terms;
