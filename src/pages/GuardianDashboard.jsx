import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import MapComponent from "../components/MapComponent";
import { LogOut, Shield, Bell, Phone, UserCheck } from "lucide-react";
import { db } from "../firebase";
import { ref, onValue } from "firebase/database";

const GuardianDashboard = () => {
    const { logout } = useAuth();
    const [wardLocation, setWardLocation] = useState(null); // Mock ward location
    const [alerts, setAlerts] = useState([]);

    // Mock data for demo - in real app would fetch from DB based on linked user
    useEffect(() => {
        // Simulating live updates
        const interval = setInterval(() => {
            // Mock movement
            setWardLocation(prev => ({
                lat: (prev?.lat || 51.505) + (Math.random() - 0.5) * 0.001,
                lng: (prev?.lng || -0.09) + (Math.random() - 0.5) * 0.001,
                lastUpdated: Date.now()
            }));
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
            <header className="bg-white px-6 py-4 shadow-sm flex justify-between items-center z-20">
                <div className="flex items-center gap-3">
                    <div className="bg-indigo-600 p-2 rounded-lg">
                        <Shield className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-xl font-bold text-gray-800">Guardian<span className="text-indigo-600">View</span></h1>
                </div>
                <button onClick={logout} className="text-gray-500 hover:text-indigo-600">
                    <LogOut className="w-5 h-5" />
                </button>
            </header>

            <main className="flex-1 p-6 max-w-6xl mx-auto w-full grid grid-cols-1 md:grid-cols-3 gap-6">

                {/* Main Map Area */}
                <div className="md:col-span-2 bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden relative min-h-[500px]">
                    {wardLocation ? (
                        <MapComponent location={wardLocation} />
                    ) : (
                        <div className="h-full flex items-center justify-center text-gray-400">
                            Connecting to Ward's Device...
                        </div>
                    )}

                    {/* Floating Info Card */}
                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-lg z-[400]">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center">
                                <UserCheck className="w-6 h-6 text-gray-600" />
                            </div>
                            <div>
                                <p className="text-xs text-gray-500 font-bold uppercase">Topic</p>
                                <p className="font-bold text-gray-800">Sarah (Daughter)</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full w-fit">
                            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                            Live Connection
                        </div>
                    </div>
                </div>

                {/* Sidebar / Alerts */}
                <div className="flex flex-col gap-4">
                    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                        <h2 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                            <Bell className="w-5 h-5 text-indigo-600" />
                            Recent Alerts
                        </h2>

                        <div className="space-y-3">
                            {/* Empty State */}
                            <div className="text-center py-8 text-gray-400 text-sm bg-gray-50 rounded-xl border border-dashed border-gray-200">
                                No active emergencies.
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-6 rounded-3xl shadow-lg text-white">
                        <h3 className="font-bold text-lg mb-2">Quick Actions</h3>
                        <div className="grid grid-cols-2 gap-3">
                            <button className="bg-white/20 hover:bg-white/30 p-3 rounded-xl flex flex-col items-center gap-2 transition-colors">
                                <Phone className="w-6 h-6" />
                                <span className="text-xs font-semibold">Call Ward</span>
                            </button>
                            <button className="bg-white/20 hover:bg-white/30 p-3 rounded-xl flex flex-col items-center gap-2 transition-colors">
                                <Shield className="w-6 h-6" />
                                <span className="text-xs font-semibold">Safe Zone</span>
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default GuardianDashboard;
