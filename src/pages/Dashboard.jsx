import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import useLocationTracking from "../hooks/useLocationTracking";
import { STAGES } from "../hooks/useEscalation";
import useEscalation from "../hooks/useEscalation";
import MapComponent from "../components/MapComponent";
import SOSButton from "../components/SOSButton";
import { calculateDistance } from "../utils/geoUtils";
import { LogOut, ShieldCheck, MapPin, User, Navigation, AlertOctagon } from "lucide-react";

const Dashboard = () => {
    const { logout } = useAuth();
    const { location } = useLocationTracking();
    const { stage, timeLeft, startSOS, cancelSOS } = useEscalation();
    const [safeZone, setSafeZone] = useState(null);

    useEffect(() => {
        if (location && !safeZone) {
            setSafeZone({
                lat: location.lat,
                lng: location.lng,
                radius: 500
            });
        }
    }, [location, safeZone]);

    // Geo-fencing Check
    useEffect(() => {
        if (location && safeZone) {
            const dist = calculateDistance(location.lat, location.lng, safeZone.lat, safeZone.lng);
            if (dist > safeZone.radius) {
                // In real app: Trigger persistent alert state
                // For demo: just log it
                console.warn(`EXITED SAFE ZONE! Distance: ${dist.toFixed(0)}m`);
            }
        }
    }, [location, safeZone]);

    const handleSOSAction = () => {
        if (stage === STAGES.IDLE) {
            startSOS();
        } // Cancel is handled by separate button to avoid accidental toggles during panic
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">

            {/* Premium Header */}
            <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm transition-all duration-300">
                <div className="max-w-md mx-auto px-4 py-3 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <div className="bg-gradient-to-tr from-blue-600 to-indigo-600 p-2 rounded-lg shadow-lg shadow-blue-500/20">
                            <ShieldCheck className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-gray-900 leading-tight">SafeGuard<span className="text-blue-600">Pro</span></h1>
                        </div>
                    </div>

                    <button
                        onClick={logout}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                    </button>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 pt-20 pb-8 px-4 max-w-md mx-auto w-full flex flex-col gap-6">

                {/* Status Cards */}
                <div className="grid grid-cols-2 gap-3">
                    {[
                        { icon: MapPin, label: "GPS Tracking", value: location ? "Active" : "Searching...", color: "text-blue-600", bg: "bg-blue-50" },
                        { icon: User, label: "Guardians", value: "3 Active", color: "text-indigo-600", bg: "bg-indigo-50" }
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between">
                            <div className={`w-10 h-10 ${item.bg} rounded-full flex items-center justify-center mb-3`}>
                                <item.icon className={`w-5 h-5 ${item.color}`} />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{item.label}</p>
                                <p className="text-sm font-bold text-gray-800">{item.value}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Map Preview */}
                <div className="rounded-3xl overflow-hidden shadow-md border border-gray-200 relative z-0 h-48 bg-gray-100">
                    {location ? (
                        <MapComponent location={location} safeZone={safeZone} />
                    ) : (
                        <div className="flex items-center justify-center h-full text-gray-400 flex-col gap-2">
                            <Navigation className="animate-spin w-6 h-6" />
                            <p className="text-xs font-medium">Acquiring satellites...</p>
                        </div>
                    )}
                </div>

                {/* SOS Action Section */}
                <div className={`
            flex-1 flex flex-col items-center justify-center transition-all duration-300
            ${stage !== STAGES.IDLE ? 'py-4' : 'py-0'}
        `}>
                    <SOSButton
                        onActivate={handleSOSAction}
                        stage={stage}
                        timeLeft={timeLeft}
                    />

                    {stage !== STAGES.IDLE && (
                        <button
                            onClick={cancelSOS}
                            className="mt-8 px-6 py-2 bg-white border border-gray-200 shadow-sm text-sm font-bold text-gray-500 rounded-full hover:bg-gray-50 hover:text-red-500 transition-colors"
                        >
                            CANCEL EMERGENCY
                        </button>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
