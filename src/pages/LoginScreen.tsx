import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'

export function LoginScreen() {
  const navigate = useNavigate()
  const [userId, setUserId] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const id = userId.trim()
    if (!id) return
    navigate('/chat', { state: { userId: id } })
  }

  return (
    <div className="login-screen">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1 className="login-title">Stream Chat</h1>
        <p className="login-subtitle">Enter your user ID to connect.</p>
        <label className="login-label" htmlFor="user-id">
          User ID
        </label>
        <input
          id="user-id"
          className="login-input"
          type="text"
          autoComplete="username"
          placeholder="e.g. alice"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
        <button className="login-submit" type="submit">
          Continue to chat
        </button>
      </form>
    </div>
  )
}
