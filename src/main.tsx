import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { EventStoreProvider } from 'applesauce-react'
import { eventStore } from './nostr'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EventStoreProvider eventStore={eventStore}>
      <App />
    </EventStoreProvider>
  </StrictMode>,
)
