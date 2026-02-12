import { useState, useEffect, useRef } from 'react';

// Stages
export const STAGES = {
    IDLE: 'IDLE',
    STAGE_1_FAMILY: 'STAGE_1_FAMILY',
    STAGE_2_DOCTOR: 'STAGE_2_DOCTOR',
    STAGE_3_AMBULANCE: 'STAGE_3_AMBULANCE',
};

// Timers (in seconds)
const STAGE_1_DURATION = 60;
const STAGE_2_DURATION = 60;

const useEscalation = () => {
    const [stage, setStage] = useState(STAGES.IDLE);
    const [timeLeft, setTimeLeft] = useState(0);
    const [activeAlerts, setActiveAlerts] = useState([]);
    const timerRef = useRef(null);

    const startSOS = () => {
        if (stage !== STAGES.IDLE) return;

        // START STAGE 1: FAMILY
        setStage(STAGES.STAGE_1_FAMILY);
        setTimeLeft(STAGE_1_DURATION);
        notifyFamily();
    };

    const cancelSOS = () => {
        setStage(STAGES.IDLE);
        setTimeLeft(0);
        if (timerRef.current) clearInterval(timerRef.current);
        setActiveAlerts([]);
        // In a real app, send "SAFE" notification
    };

    const notifyFamily = () => {
        // FREE SOLUTION: Opens user's default SMS app
        // Note: This relies on the user pressing "Send" on their device.
        console.log("dispatching to FAMILY (SMS)...");
        const message = encodeURIComponent("SOS! I need help. Track me here: https://maps.google.com/?q=12.9716,77.5946");
        const guardianNumber = "9080488421"; // Replace with real guardian number from DB
        // In a real device, this opens the SMS app with number pre-filled
        window.location.href = `sms:${guardianNumber}?body=${message}`;

        setActiveAlerts(prev => [...prev, { stage: 'FAMILY', time: new Date() }]);
    };

    const notifyDoctor = () => {
        console.log("dispatching to DOCTOR...");
        // For Doctor, we could use a WhatsApp link if preferred
        // window.open(`https://wa.me/?text=${encodeURIComponent("Medical Emergency! Patient needs help.")}`, '_blank');
        setActiveAlerts(prev => [...prev, { stage: 'DOCTOR', time: new Date() }]);
    };

    const triggerAmbulance = () => {
        console.log("ESCALATION MAX: CALLING AMBULANCE (108)");
        setActiveAlerts(prev => [...prev, { stage: 'AMBULANCE', time: new Date() }]);
        // Attempt to open dialer
        window.open('tel:108');
    };

    useEffect(() => {
        if (stage === STAGES.IDLE) return;

        timerRef.current = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    // Timer finished for current stage, escalate!
                    if (stage === STAGES.STAGE_1_FAMILY) {
                        setStage(STAGES.STAGE_2_DOCTOR);
                        notifyDoctor();
                        return STAGE_2_DURATION; // Reset timer for next stage
                    } else if (stage === STAGES.STAGE_2_DOCTOR) {
                        setStage(STAGES.STAGE_3_AMBULANCE);
                        triggerAmbulance();
                        clearInterval(timerRef.current); // End of auto-escalation
                        return 0;
                    }
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(timerRef.current);
    }, [stage]);

    return {
        stage,
        timeLeft,
        startSOS,
        cancelSOS,
        activeAlerts
    };
};

export default useEscalation;
