import { useState } from "react";
import { auth } from "../firebase";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { Shield, Phone, ArrowRight, Lock } from "lucide-react";

const Login = () => {
    const [phoneNumber, setPhoneNumber] = useState("");
    const [otp, setOtp] = useState("");
    const [step, setStep] = useState("INPUT_PHONE"); // INPUT_PHONE, INPUT_OTP
    const [confirmationResult, setConfirmationResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const setupRecaptcha = () => {
        if (!window.recaptchaVerifier) {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, "recaptcha-container", {
                size: "invisible",
                callback: () => {
                    // reCAPTCHA solved, allow signInWithPhoneNumber.
                },
            });
        }
    };

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        if (phoneNumber.length < 10) {
            setError("Please enter a valid phone number.");
            setLoading(false);
            return;
        }

        try {
            setupRecaptcha();
            const appVerifier = window.recaptchaVerifier;

            // Format phone number: Prepend +91 if user didn't include a country code
            let formattedNumber = phoneNumber.trim();
            if (!formattedNumber.startsWith("+")) {
                formattedNumber = "+91" + formattedNumber;
            }

            console.log("Sending OTP to:", formattedNumber); // Debug log

            const initConfirmation = await signInWithPhoneNumber(auth, formattedNumber, appVerifier);
            setConfirmationResult(initConfirmation);
            setStep("INPUT_OTP");
        } catch (err) {
            console.error(err);
            console.log("Error code:", err.code);
            console.log("Error message:", err.message);

            // More helpful error messages
            let msg = "Failed to send OTP.";
            if (err.code === 'auth/invalid-phone-number') msg = "Invalid phone number format.";
            if (err.code === 'auth/too-many-requests') msg = "Too many requests. Try again later.";

            setError(msg + " " + (err.message || ""));
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            await confirmationResult.confirm(otp);
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            setError("Invalid OTP. Please checking.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-gradient-to-tr from-blue-700 to-indigo-600 p-8 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-white/10 opacity-30 blur-2xl rounded-full -translate-y-1/2 scale-150"></div>
                    <div className="relative z-10 mx-auto w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-6 shadow-lg border border-white/20">
                        <Shield className="w-10 h-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-black text-white tracking-tight">SafeGuard<span className="text-blue-200">Pro</span></h1>
                    <p className="text-blue-100 mt-2 font-medium">Premium Emergency Response</p>
                </div>

                <div className="p-8">
                    {error && (
                        <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
                            {error}
                        </div>
                    )}

                    {step === "INPUT_PHONE" ? (
                        <form onSubmit={handleSendOtp}>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                            <div className="relative mb-6">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Phone className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="tel"
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                                    placeholder="+1 234 567 8900"
                                    value={phoneNumber}
                                    onChange={(e) => setPhoneNumber(e.target.value)}
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex items-center justify-center bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
                            >
                                {loading ? "Sending..." : "Send OTP"} <ArrowRight className="ml-2 w-4 h-4" />
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOtp}>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Enter OTP</label>
                            <div className="relative mb-6">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-gray-400" />
                                </div>
                                <input
                                    type="text"
                                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors"
                                    placeholder="123456"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors disabled:opacity-50"
                            >
                                {loading ? "Verifying..." : "Verify & Login"}
                            </button>
                            <button
                                type="button"
                                onClick={() => setStep("INPUT_PHONE")}
                                className="w-full mt-4 text-sm text-gray-500 hover:text-gray-700"
                            >
                                Back to Phone Number
                            </button>
                        </form>
                    )}
                    <div id="recaptcha-container"></div>
                </div>
            </div>
        </div>
    );
};

export default Login;
