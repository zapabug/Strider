import { MapContainer, TileLayer } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import Routing from './Routing';

// Placeholder data for a ride. In the future, this will come from Nostr events.
const mockRide = {
  id: 1,
  title: 'Saturday Morning Ride',
  location: { lat: 34.0522, lng: -118.2437 }, // Downtown Los Angeles
};

export function RideMap() {
  const position: LatLngExpression = [mockRide.location.lat, mockRide.location.lng];

  return (
    <MapContainer center={position} zoom={10} scrollWheelZoom={false} className="h-[500px] w-full rounded-lg">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Routing />
    </MapContainer>
  );
} 