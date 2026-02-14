import { Outlet } from 'react-router-dom';

const MainLayout = () => {
    return (
        <div className="flex h-screen overflow-hidden bg-gray-100">
            {/* Sidebar Placeholder */}
            <aside className="hidden w-64 overflow-y-auto border-r border-gray-200 bg-white md:block">
                <div className="flex h-16 items-center justify-center border-b border-gray-200 px-6">
                    <span className="text-lg font-bold text-gray-800">MediCare</span>
                </div>
                <nav className="p-4 space-y-2">
                    <div className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Dashboard</div>
                    <div className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Appointments</div>
                    <div className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-md">Settings</div>
                </nav>
            </aside>

            <div className="flex flex-1 flex-col overflow-hidden">
                {/* Header Placeholder */}
                <header className="flex h-16 items-center justify-between border-b border-gray-200 bg-white px-6">
                    <div className="text-xl font-semibold text-gray-800">Dashboard</div>
                    <div className="flex items-center space-x-4">
                        <div className="h-8 w-8 rounded-full bg-gray-300"></div>
                    </div>
                </header>

                {/* Main Content */}
                <main className="flex-1 overflow-y-auto overflow-x-hidden bg-gray-100 p-6">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
