import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { ChatScreen } from './pages/ChatScreen'
import { LoginScreen } from './pages/LoginScreen'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginScreen />} />
        <Route path="/chat" element={<ChatScreen />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
