import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { CometChatUIKit, UIKitSettingsBuilder } from '@cometchat/chat-uikit-react'
import { COMETCHAT_CONSTANTS, getCredentialsError } from './config'

interface CometChatContextValue {
  isReady: boolean
  error: string | null
  uid: string
}

const CometChatContext = createContext<CometChatContextValue>({
  isReady: false,
  error: null,
  uid: '',
})

export const useCometChat = () => useContext(CometChatContext)

let initialized = false
let loginInFlight: Promise<unknown> | null = null

async function ensureLoggedIn(uid: string): Promise<void> {
  const existing = await CometChatUIKit.getLoggedinUser()
  if (existing?.getUid() === uid) return

  if (existing && existing.getUid() !== uid) {
    await CometChatUIKit.logout()
  }

  if (loginInFlight) {
    await loginInFlight
    return
  }

  loginInFlight = CometChatUIKit.login(uid)
  try {
    await loginInFlight
  } finally {
    loginInFlight = null
  }
}

interface CometChatProviderProps {
  uid: string
  children: ReactNode
}

export function CometChatProvider({ uid, children }: CometChatProviderProps) {
  const [isReady, setIsReady] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const credentialsError = getCredentialsError()
    if (credentialsError) {
      setError(credentialsError)
      return
    }

    let cancelled = false

    async function setup() {
      try {
        if (!initialized) {
          initialized = true

          const settings = new UIKitSettingsBuilder()
            .setAppId(COMETCHAT_CONSTANTS.APP_ID)
            .setRegion(COMETCHAT_CONSTANTS.REGION)
            .setAuthKey(COMETCHAT_CONSTANTS.AUTH_KEY)
            .subscribePresenceForAllUsers()
            .build()

          await CometChatUIKit.init(settings)
        }

        await ensureLoggedIn(uid)

        if (!cancelled) {
          setIsReady(true)
        }
      } catch (e) {
        if (!cancelled) {
          setError(String(e))
        }
      }
    }

    setIsReady(false)
    setError(null)
    setup()

    return () => {
      cancelled = true
    }
  }, [uid])

  if (error) {
    return (
      <div className="cometchat-error">
        <h2>CometChat setup error</h2>
        <p>{error}</p>
      </div>
    )
  }

  if (!isReady) {
    return (
      <div className="cometchat-loading">
        <p>Connecting to CometChat as <strong>{uid}</strong>…</p>
      </div>
    )
  }

  return (
    <CometChatContext.Provider value={{ isReady, error, uid }}>
      {children}
    </CometChatContext.Provider>
  )
}
