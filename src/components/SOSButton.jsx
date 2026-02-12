import { AlertCircle, Phone, HeartPulse, ShieldAlert } from "lucide-react";

const SOSButton = ({ onActivate, stage, timeLeft }) => {
    const isIdle = stage === 'IDLE';

    return (
        <div className="flex flex-col items-center justify-center w-full">
            <button
                onClick={onActivate}
                className={`
          relative group flex items-center justify-center
          w-48 h-48 rounded-full
          transition-all duration-500 ease-in-out
          ${isIdle
                        ? 'bg-gradient-to-br from-red-500 to-red-700 shadow-[0_10px_40px_rgba(220,38,38,0.5)] hover:scale-105 hover:shadow-[0_20px_60px_rgba(220,38,38,0.7)]'
                        : 'bg-white shadow-[0_0_0_8px_rgba(220,38,38,0.1)] scale-110 animate-pulse ring-4 ring-red-500 ring-offset-4 ring-offset-white'
                    }
        `}
            >
                {/* Inner Circle / Content */}
                <div className={`
          absolute inset-2 rounded-full border-2 border-white/20 flex flex-col items-center justify-center
          ${!isIdle ? 'bg-red-600' : ''}
        `}>
                    {isIdle ? (
                        <>
                            <ShieldAlert className="w-16 h-16 text-white mb-2 drop-shadow-md" />
                            <span className="text-2xl font-black text-white tracking-widest drop-shadow-md">SOS</span>
                            <span className="text-xs text-red-100 font-medium uppercase tracking-wider mt-1">Emergency</span>
                        </>
                    ) : (
                        <>
                            <span className="text-4xl font-bold text-white tabular-nums">{timeLeft > 0 ? timeLeft : '!!!'}</span>
                            <span className="text-xs text-white/90 font-medium uppercase mt-1">Seconds</span>
                        </>
                    )}
                </div>

                {/* Safe Ripple (only when idle to suggest interactivity) */}
                {isIdle && (
                    <span className="absolute -inset-4 rounded-full border border-red-500/30 animate-ping opacity-75"></span>
                )}
            </button>

            {/* Stage Indicators */}
            {!isIdle && (
                <div className="mt-8 w-full max-w-sm">
                    <div className="flex justify-between relative">
                        {/* Connecting Line */}
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 rounded-full"></div>
                        <div
                            className="absolute top-1/2 left-0 h-1 bg-gradient-to-r from-red-500 to-orange-500 -z-10 rounded-full transition-all duration-1000"
                            style={{ width: stage === 'STAGE_1_FAMILY' ? '33%' : stage === 'STAGE_2_DOCTOR' ? '66%' : '100%' }}
                        ></div>

                        {/* Steps */}
                        <StageStep
                            active={true}
                            icon={<HeartPulse size={16} />}
                            label="Family"
                            color="bg-red-500"
                        />
                        <StageStep
                            active={stage !== 'STAGE_1_FAMILY'}
                            icon={<AlertCircle size={16} />}
                            label="Doctor"
                            color="bg-orange-500"
                        />
                        <StageStep
                            active={stage === 'STAGE_3_AMBULANCE'}
                            icon={<Phone size={16} />}
                            label="108"
                            color="bg-blue-600"
                        />
                    </div>

                    {/* Current Status Text */}
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Current Action</p>
                        <div className="inline-block mt-2 px-6 py-2 bg-red-50 text-red-700 rounded-full border border-red-100 font-bold text-lg shadow-sm animate-bounce">
                            {stage === 'STAGE_1_FAMILY' && "Notifying Family..."}
                            {stage === 'STAGE_2_DOCTOR' && "Alerting Doctor..."}
                            {stage === 'STAGE_3_AMBULANCE' && "Calling Ambulance!"}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const StageStep = ({ active, icon, label, color }) => (
    <div className="flex flex-col items-center gap-2">
        <div className={`
            w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-500
            ${active ? `${color} scale-110` : 'bg-gray-300 scale-100'}
        `}>
            {icon}
        </div>
        <span className={`text-xs font-bold transition-colors ${active ? 'text-gray-800' : 'text-gray-400'}`}>{label}</span>
    </div>
);

export default SOSButton;
