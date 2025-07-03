import { useState } from 'react'
import { RideMap } from './components/RideMap'
import { useEventModel } from 'applesauce-react/hooks'
import { ProfileModel } from 'applesauce-core/models'
import { CreateRidePage, type RideData } from './pages/CreateRide'
import { RideManagementPage } from './pages/RideManagementPage'

type Page = 'home' | 'create-ride' | 'manage-ride'

function App() {
  const [pubkey, setPubkey] = useState<string | null>(null)
  const [page, setPage] = useState<Page>('home')
  const [rides, setRides] = useState<RideData[]>([])
  const [selectedRideId, setSelectedRideId] = useState<string | null>(null)

  const profile = useEventModel(ProfileModel, pubkey ? [pubkey] : undefined)

  const handleConnect = async () => {
    if (window.nostr) {
      try {
        const pk = await window.nostr.getPublicKey()
        setPubkey(pk)
      } catch (error) {
        console.error("Failed to get public key:", error)
        alert("Failed to connect with Nostr extension.")
      }
    } else {
      alert("Nostr extension not found!")
    }
  }

  const handlePublishRide = (newRideData: Omit<RideData, 'id' | 'organizerPubkey' | 'attendees'>) => {
    if (!pubkey) {
      alert("You must be logged in to publish a ride.")
      return
    }
    const newRide: RideData = {
      ...newRideData,
      id: `ride-${Date.now()}`,
      organizerPubkey: pubkey,
      attendees: [pubkey], // Organizer is the first attendee
    }
    setRides([...rides, newRide])
    setSelectedRideId(newRide.id)
    setPage('manage-ride')
  }
  
  const selectedRide = rides.find(r => r.id === selectedRideId)

  const HomePage = () => (
    <main className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto text-center pt-16">
        <h1 className="text-6xl font-extrabold text-white mb-4">
          Strider
        </h1>
        <p className="text-2xl text-zinc-300 mb-12">
          Your Ride, Your Rules. Organized on Nostr.
        </p>
      </div>

      {/* Map Section */}
      <div className="max-w-5xl mx-auto my-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-4xl font-bold text-white">Upcoming Rides</h2>
          <div>
            {rides.length > 0 && (
              <button onClick={() => { setSelectedRideId(rides[0].id); setPage('manage-ride'); }} className="mr-4 bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-lg">
                Manage Latest Ride
              </button>
            )}
            {pubkey && (
              <button onClick={() => setPage('create-ride')} className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg text-lg">
                Create a Ride
              </button>
            )}
          </div>
        </div>
        <div className="bg-zinc-800/50 p-2 rounded-lg shadow-lg">
          <RideMap />
        </div>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 text-left">
        {/* The Problem */}
        <div className="bg-zinc-800/50 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-white mb-4">The Hassle of Group Rides</h2>
          <p className="text-zinc-300 leading-relaxed">
            Coordinating group rides is a mess of group chats, payment apps, and last-minute dropouts. Chasing people for lunch money and getting a final headcount is harder than the ride itself. Existing tools are centralized, complicated, and not built for us.
          </p>
        </div>

        {/* The Solution */}
        <div className="bg-zinc-800/50 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-white mb-4">A True Rider's Companion</h2>
          <p className="text-zinc-300 leading-relaxed">
            Strider is more than just another helmet communicator. It's a decentralized coordination tool. Create a ride, set a buy-in for food or supplies using sats, and let riders RSVP and pay instantly with a Zap. It's simple, transparent, and built on the open protocol of Nostr.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-12 text-center">
        <div className="bg-blue-900/20 border border-blue-500/30 p-8 rounded-lg">
          <h2 className="text-3xl font-bold text-white mb-4">The Ethos: We Can Just Build Things</h2>
          <p className="text-zinc-300 leading-relaxed max-w-3xl mx-auto">
            Why wait for a company to build the tools we need? Nostr provides a decentralized, censorship-resistant foundation for communication and value transfer. Strider is proof that we can build our own solutions, tailor-made for our communities, without asking for permission. It's about freedom, ownership, and the power of open protocols.
          </p>
        </div>
      </div>
    </main>
  )

  return (
    <div className="bg-zinc-900 text-zinc-100 min-h-screen font-sans">
      {page === 'home' && <HomePage />}
      {page === 'create-ride' && <CreateRidePage onBack={() => setPage('home')} onPublish={handlePublishRide} />}
      {page === 'manage-ride' && selectedRide && <RideManagementPage ride={selectedRide} loggedInUserPubkey={pubkey || ''} onBack={() => setPage('home')} />}

      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!pubkey ? (
          <button
            onClick={handleConnect}
            className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
            title="Connect with Nostr"
          >
            <img
              src="https://camo.githubusercontent.com/8fc030d170b472876019dc1ff3b0b67d925034c8d441e6709bbb0a0631904b5b/68747470733a2f2f6e6f7374722e6275696c642f692f6e6f7374722e6275696c645f633538646131626162343238653766313835393664376562383062303536633530666239623939383535326261336230373764656532613163316538373066642e676966"
              alt="Connect Nostr"
              className="w-12 h-12"
            />
          </button>
        ) : (
          <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center shadow-lg overflow-hidden">
            {profile?.picture ? (
              <img
                src={profile.picture}
                alt={profile.name || 'User profile picture'}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-xl font-bold text-white">
                {pubkey.slice(0, 2)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
