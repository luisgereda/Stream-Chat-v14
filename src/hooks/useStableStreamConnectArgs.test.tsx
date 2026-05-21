import { renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useStableStreamConnectArgs } from './useStableStreamConnectArgs'

describe('useStableStreamConnectArgs', () => {
  it('keeps tokenOrProvider reference stable when userId is unchanged (avoids Stream reconnect loop)', () => {
    const { result, rerender } = renderHook(() => useStableStreamConnectArgs('jose'))
    const first = result.current.tokenOrProvider
    rerender()
    rerender()
    expect(result.current.tokenOrProvider).toBe(first)
    expect(result.current.userData).toEqual({ id: 'jose' })
  })

  it('replaces tokenOrProvider when userId changes', () => {
    const { result, rerender } = renderHook(
      ({ userId }: { userId: string }) => useStableStreamConnectArgs(userId),
      { initialProps: { userId: 'jose' } },
    )
    const joseProvider = result.current.tokenOrProvider
    rerender({ userId: 'maria' })
    expect(result.current.tokenOrProvider).not.toBe(joseProvider)
    expect(result.current.userData).toEqual({ id: 'maria' })
  })
})
