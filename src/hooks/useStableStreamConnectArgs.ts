import { useCallback, useMemo } from 'react'
import { fetchChatToken } from '../config/stream'

/**
 * Stable args for `useCreateChatClient`. The SDK's effect depends on
 * `tokenOrProvider` by reference — an inline `() => fetch...` changes every
 * render and causes connect/disconnect loops after `setChatClient` updates.
 */
export function useStableStreamConnectArgs(userId: string) {
  const tokenOrProvider = useCallback(() => fetchChatToken(userId), [userId])
  const userData = useMemo(() => ({ id: userId }), [userId])
  return { tokenOrProvider, userData }
}
