import axios from 'axios'

/** Stream Chat public API key (use env vars in production). */
export const STREAM_API_KEY = 'hssnvz42gcw5'

/**
 * Fetches a Stream user JWT from your token service (same pattern as setUserToken(response.data)).
 */
export async function fetchChatToken(userId: string): Promise<string> {
  const response = await axios.get<string | { token?: string }>(`http://localhost:80/${userId}`)
  const data = response.data
  if (typeof data === 'string') return data
  if (data && typeof data === 'object' && typeof data.token === 'string') return data.token
  throw new Error('Token server response.data was not a JWT string or { token: string }')
}
