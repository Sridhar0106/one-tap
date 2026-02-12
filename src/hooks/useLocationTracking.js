import { useState, useEffect } from "react";
import { db, auth } from "../firebase";
import { ref, update } from "firebase/database";

const useLocationTracking = () => {
    const [location, setLocation] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser");
            return;
        }

        const userId = auth.currentUser?.uid;

        const success = (position) => {
            const { latitude, longitude, accuracy } = position.coords;
            const newLocation = { lat: latitude, lng: longitude };
            setLocation(newLocation);

            // Update Firebase if user is logged in
            if (userId) {
                update(ref(db, `users/${userId}/location`), {
                    lat: latitude,
                    lng: longitude,
                    accuracy,
                    lastUpdated: Date.now(),
                }).catch(err => console.error("Firebase update failed:", err));
            }
        };

        const handleError = (error) => {
            setError(error.message);
        };

        // Use watchPosition for continuous updates
        const watcher = navigator.geolocation.watchPosition(success, handleError, {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
        });

        return () => navigator.geolocation.clearWatch(watcher);
    }, [auth.currentUser]); // Re-run if auth state changes, though usually persistent

    return { location, error };
};

export default useLocationTracking;
