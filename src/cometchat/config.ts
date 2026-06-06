export const COMETCHAT_CONSTANTS = {
  APP_ID: import.meta.env.VITE_COMETCHAT_APP_ID as string,
  REGION: import.meta.env.VITE_COMETCHAT_REGION as string,
  AUTH_KEY: import.meta.env.VITE_COMETCHAT_AUTH_KEY as string,
}

export const TEST_USERS = [
  { uid: 'cometchat-uid-1', label: 'User 1' },
  { uid: 'cometchat-uid-2', label: 'User 2' },
] as const

export function getCredentialsError(): string | null {
  const { APP_ID, REGION, AUTH_KEY } = COMETCHAT_CONSTANTS
  if (!APP_ID || !REGION || !AUTH_KEY) {
    return 'Missing CometChat credentials. Copy .env.example to .env and add your App ID, Region, and Auth Key from https://app.cometchat.com'
  }
  return null
}
