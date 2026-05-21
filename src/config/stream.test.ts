import axios from 'axios'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { fetchChatToken } from './stream'

describe('fetchChatToken', () => {
  beforeEach(() => {
    vi.spyOn(axios, 'get')
  })

  afterEach(() => {
    vi.mocked(axios.get).mockRestore()
  })

  it('GETs http://localhost:80/jose and returns string token', async () => {
    vi.mocked(axios.get).mockResolvedValueOnce({ data: 'mock-jwt-for-jose' })
    const token = await fetchChatToken('jose')
    expect(axios.get).toHaveBeenCalledTimes(1)
    expect(axios.get).toHaveBeenCalledWith('http://localhost:80/jose')
    expect(token).toBe('mock-jwt-for-jose')
  })

  it('returns token from JSON body', async () => {
    vi.mocked(axios.get).mockResolvedValueOnce({ data: { token: 'from-json' } })
    await expect(fetchChatToken('jose')).resolves.toBe('from-json')
  })
})
