import { useState } from 'react';
import type { LatLng, LatLngExpression } from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';

export interface RideData {
  id: string;
  organizerPubkey: string;
  title: string;
  description: string;
  startTime: number;
  waypoints: LatLng[];
  attendees: string[];
}

// A component to handle adding and removing markers
function AddMarkerToClick({ onMarkersChange }: { onMarkersChange: (markers: LatLng[]) => void }) {
  const [markers, setMarkers] = useState<LatLng[]>([]);

  useMapEvents({
    click(e) {
      const newMarkers = [...markers, e.latlng];
      setMarkers(newMarkers);
      onMarkersChange(newMarkers);
    },
  });

  const handleRemoveMarker = (e: React.MouseEvent, markerToRemove: LatLng) => {
    e.stopPropagation();
    const newMarkers = markers.filter(marker => marker !== markerToRemove);
    setMarkers(newMarkers);
    onMarkersChange(newMarkers);
  };

  return (
    <>
      {markers.map((position, idx) => 
        <Marker key={idx} position={position as LatLngExpression}>
          <Popup>
            <div className="text-center font-sans">
              <h3 className="font-bold">Waypoint {idx + 1}</h3>
              <button 
                onClick={(e) => handleRemoveMarker(e, position)}
                className="text-red-500 hover:text-red-700 text-xs font-semibold mt-1"
              >
                Remove
              </button>
            </div>
          </Popup>
        </Marker>
      )}
    </>
  );
}

interface CreateRidePageProps {
  onPublish: (rideData: Omit<RideData, 'organizerPubkey' | 'attendees' | 'id'>) => void;
  onBack: () => void;
}

export function CreateRidePage({ onPublish, onBack }: CreateRidePageProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [waypoints, setWaypoints] = useState<LatLng[]>([]);

  const handlePublish = () => {
    const startTime = new Date(`${date}T${time}`).getTime();
    onPublish({ title, description, startTime, waypoints });
  };

  return (
    <div className="container mx-auto px-4 py-16 text-white font-sans">
      <div className="mb-8">
        <button onClick={onBack} className="text-blue-400 hover:text-blue-300">&larr; Back to Home</button>
      </div>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-bold">Create a New Ride</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form Fields */}
        <div className="bg-zinc-800/50 p-8 rounded-lg">
          <div className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-zinc-300 mb-1">Title</label>
              <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Saturday Morning Cruise" className="w-full bg-zinc-700 border-zinc-600 rounded-md p-2" />
            </div>
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-zinc-300 mb-1">Description</label>
              <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={4} placeholder="Ride details, pace, what to bring, etc." className="w-full bg-zinc-700 border-zinc-600 rounded-md p-2"></textarea>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-zinc-300 mb-1">Date</label>
                <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="w-full bg-zinc-700 border-zinc-600 rounded-md p-2" />
              </div>
              <div>
                <label htmlFor="time" className="block text-sm font-medium text-zinc-300 mb-1">Time</label>
                <input type="time" id="time" value={time} onChange={e => setTime(e.target.value)} className="w-full bg-zinc-700 border-zinc-600 rounded-md p-2" />
              </div>
            </div>
          </div>
        </div>

        {/* Map Area */}
        <div className="bg-zinc-800/50 p-8 rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Plan Your Route</h2>
          <p className="text-sm text-zinc-400 mb-2">Click on the map to add points. Use the scroll wheel to zoom.</p>
          <div className="h-96 w-full rounded-lg overflow-hidden">
            <MapContainer center={[34.0522, -118.2437]} zoom={10} scrollWheelZoom={true} className="h-full w-full">
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <AddMarkerToClick onMarkersChange={setWaypoints} />
            </MapContainer>
          </div>
        </div>
      </div>
      
      <div className="mt-8 flex justify-end">
        <button onClick={handlePublish} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-lg text-lg">
          Publish Ride to Nostr
        </button>
      </div>
    </div>
  );
} 