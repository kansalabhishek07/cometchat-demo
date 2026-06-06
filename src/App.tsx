import { useState } from 'react'
import { CometChatProvider } from './cometchat/CometChatProvider'
import { LoginScreen } from './components/LoginScreen'
import { ChatScreen } from './components/ChatScreen'
import './App.css'

const SESSION_KEY = 'cometchat_uid'

function App() {
  const [uid, setUid] = useState<string | null>(() =>
    sessionStorage.getItem(SESSION_KEY),
  )

  function handleLogin(nextUid: string) {
    sessionStorage.setItem(SESSION_KEY, nextUid)
    setUid(nextUid)
  }

  function handleLogout() {
    sessionStorage.removeItem(SESSION_KEY)
    setUid(null)
  }

  if (!uid) {
    return <LoginScreen onLogin={handleLogin} />
  }

  return (
    <CometChatProvider uid={uid}>
      <ChatScreen onLogout={handleLogout} />
    </CometChatProvider>
  )
}

export default App
