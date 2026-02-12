import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

// Fix for Leaflet default icon not showing in webpack/vite builds
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

const MapComponent = ({ location, safeZone }) => {
    const defaultCenter = [51.505, -0.09]; // Default fallback if no location

    return (
        <MapContainer
            center={location ? [location.lat, location.lng] : defaultCenter}
            zoom={15}
            scrollWheelZoom={true}
            className="h-[400px] w-full rounded-lg shadow-md z-0"
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {location && (
                <Marker position={[location.lat, location.lng]}>
                    <Popup>
                        You are here.
                    </Popup>
                </Marker>
            )}

            {safeZone && (
                <Circle
                    center={[safeZone.lat, safeZone.lng]}
                    radius={safeZone.radius}
                    pathOptions={{ color: 'green', fillColor: 'green', fillOpacity: 0.2 }}
                />
            )}
        </MapContainer>
    );
};

export default MapComponent;
