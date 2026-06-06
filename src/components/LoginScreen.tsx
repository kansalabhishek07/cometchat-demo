import { TEST_USERS, getCredentialsError } from '../cometchat/config'

interface LoginScreenProps {
  onLogin: (uid: string) => void
}

export function LoginScreen({ onLogin }: LoginScreenProps) {
  const credentialsError = getCredentialsError()

  return (
    <div className="login-screen">
      <div className="login-card">
        <h1>CometChat Demo</h1>
        <p className="login-subtitle">
          Sign in as a test user to start one-to-one messaging. Open this app in
          a normal window and an incognito window, pick different users, then
          chat in real time.
        </p>

        {credentialsError ? (
          <div className="login-error" role="alert">
            <p>{credentialsError}</p>
            <p>
              Put your credentials in <code>.env</code> (not <code>.env.example</code>),
              then restart the dev server with <code>npm run dev</code>.
            </p>
          </div>
        ) : (
          <div className="login-actions">
            {TEST_USERS.map((user) => (
              <button
                key={user.uid}
                type="button"
                className="login-button"
                onClick={() => onLogin(user.uid)}
              >
                <span className="login-button-label">{user.label}</span>
                <span className="login-button-uid">{user.uid}</span>
              </button>
            ))}
          </div>
        )}

        <ol className="login-steps">
          <li>Run <code>npm run dev</code> and open <code>http://localhost:5173</code></li>
          <li>Log in as User 1 in your normal browser window</li>
          <li>Open an incognito window and log in as User 2</li>
          <li>Go to the Users tab, select the other user, and send a message</li>
        </ol>
      </div>
    </div>
  )
}
