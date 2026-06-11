import { useState } from 'react'

export default function App() {
  const [message, setMessage] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  async function sendMessage() {
    if (!message.trim()) return
    setLoading(true)
    try {
      const res = await fetch('http://localhost:8000/echo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message })
      })
      const data = await res.json()
      setResponse(data.message)
    } catch (e) {
      setResponse('Error: could not reach backend. Is it running?')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold text-purple-600 mb-2">
          BrainBase
        </h1>
        <p className="text-gray-500 text-sm mb-6">
          Type something and send it to the backend
        </p>
        <input
          className="w-full border border-gray-200 rounded-lg p-3 mb-3 focus:outline-none focus:ring-2 focus:ring-purple-300"
          placeholder="Type a message..."
          value={message}
          onChange={e => setMessage(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && sendMessage()}
        />
        <button
          onClick={sendMessage}
          disabled={loading}
          className="w-full bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white font-semibold rounded-lg p-3 transition-colors"
        >
          {loading ? 'Sending...' : 'Send to backend'}
        </button>
        {response && (
          <div className="mt-4 p-4 bg-purple-50 border border-purple-100 rounded-lg">
            <p className="text-xs text-purple-400 font-semibold mb-1">Backend replied:</p>
            <p className="text-gray-700">{response}</p>
          </div>
        )}
      </div>
    </div>
  )
}