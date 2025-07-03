import { ProfileModel } from 'applesauce-core/models';
import { useEventModel } from 'applesauce-react/hooks';
import type { RideData } from './CreateRide';

interface AttendeeCardProps {
  pubkey: string;
}

// A simple component to display a user's profile card
function AttendeeCard({ pubkey }: AttendeeCardProps) {
  const profile = useEventModel(ProfileModel, [pubkey]);
  return (
    <div className="bg-zinc-700 p-3 rounded-lg flex items-center gap-4">
      <div className="w-12 h-12 bg-zinc-600 rounded-full overflow-hidden">
        {profile?.picture && <img src={profile.picture} alt={profile.name} className="w-full h-full object-cover" />}
      </div>
      <div>
        <div className="font-bold text-white">{profile?.name || pubkey.slice(0, 12)}</div>
        <div className="text-sm text-zinc-400 font-mono">{profile?.nip05}</div>
      </div>
    </div>
  );
}

interface RideManagementPageProps {
  ride: RideData;
  loggedInUserPubkey: string;
  onBack: () => void;
}

export function RideManagementPage({ ride, loggedInUserPubkey, onBack }: RideManagementPageProps) {
  const isOrganizer = loggedInUserPubkey === ride.organizerPubkey;

  // This will eventually be replaced with the Web of Trust logic for participants
  const OrganizerView = () => (
    <div>
      <h2 className="text-2xl font-bold mb-4">All Attendees ({ride.attendees.length})</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {ride.attendees.map(pubkey => (
          <div key={pubkey} className="flex items-center justify-between bg-zinc-800 p-2 rounded-lg">
            <AttendeeCard pubkey={pubkey} />
            <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-sm">Kick</button>
          </div>
        ))}
      </div>
    </div>
  );

  const ParticipantView = () => (
    <div>
      <h2 className="text-2xl font-bold mb-4">Who's Going? (Your View)</h2>
      
      {/* TODO: Implement Web of Trust Logic Here */}
      <div className="space-y-6">
        <p className="text-zinc-400">Web of Trust view is not yet implemented.</p>
        <p className="text-zinc-400">Total attendees: {ride.attendees.length}</p>
      </div>
    </div>
  );

  return (
    <div className="container mx-auto px-4 py-16 text-white font-sans">
      <div className="mb-8">
        <button onClick={onBack} className="text-blue-400 hover:text-blue-300">&larr; Back to Home</button>
      </div>
      <h1 className="text-4xl font-bold mb-2">{ride.title}</h1>
      <p className="text-lg text-zinc-300 mb-8">Organized by: <span className="font-mono text-sm">{ride.organizerPubkey.slice(0,12)}...</span></p>
      
      {isOrganizer ? <OrganizerView /> : <ParticipantView />}
    </div>
  );
} 