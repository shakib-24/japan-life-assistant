'use client'

import { useState, useRef, useEffect } from 'react'

type Message = {
  role: 'user' | 'ai'
  text: string
}

const BTN = 56   // button size px (w-14)
const GAP = 8    // gap between button and chat window
const EDGE = 16  // min distance from screen edge

export default function FloatingChat() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'ai', text: 'こんにちは！ Hi! I\'m your Japan Life Assistant. Ask me anything about living in Japan — halal food, garbage sorting, job interviews, and more!' },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [mounted, setMounted] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)
  const hasDragged = useRef(false)
  const offset = useRef({ x: 0, y: 0 })
  const posRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const x = window.innerWidth - BTN - EDGE
    const y = window.innerHeight - BTN - EDGE
    posRef.current = { x, y }
    setPos({ x, y })
    setMounted(true)
  }, [])

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, open])

  useEffect(() => {
    function onMouseMove(e: MouseEvent) {
      if (!dragging.current) return
      const x = Math.max(0, Math.min(window.innerWidth - BTN, e.clientX - offset.current.x))
      const y = Math.max(0, Math.min(window.innerHeight - BTN, e.clientY - offset.current.y))
      if (!hasDragged.current && (Math.abs(x - posRef.current.x) > 4 || Math.abs(y - posRef.current.y) > 4)) {
        hasDragged.current = true
      }
      posRef.current = { x, y }
      setPos({ x, y })
    }
    function onMouseUp() { dragging.current = false }

    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('mouseup', onMouseUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [])

  useEffect(() => {
    function onTouchMove(e: TouchEvent) {
      if (!dragging.current) return
      const t = e.touches[0]
      const x = Math.max(0, Math.min(window.innerWidth - BTN, t.clientX - offset.current.x))
      const y = Math.max(0, Math.min(window.innerHeight - BTN, t.clientY - offset.current.y))
      if (!hasDragged.current && (Math.abs(x - posRef.current.x) > 4 || Math.abs(y - posRef.current.y) > 4)) {
        hasDragged.current = true
      }
      posRef.current = { x, y }
      setPos({ x, y })
      e.preventDefault()
    }
    function onTouchEnd() { dragging.current = false }

    window.addEventListener('touchmove', onTouchMove, { passive: false })
    window.addEventListener('touchend', onTouchEnd)
    return () => {
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [])

  function startDrag(clientX: number, clientY: number) {
    dragging.current = true
    hasDragged.current = false
    offset.current = { x: clientX - posRef.current.x, y: clientY - posRef.current.y }
  }

  function handleClick() {
    if (hasDragged.current) return
    setOpen(prev => !prev)
  }

  async function sendMessage() {
    const text = input.trim()
    if (!text || loading) return

    setInput('')
    setMessages(prev => [...prev, { role: 'user', text }])
    setLoading(true)

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text }),
      })
      const data = await res.json()
      if (!res.ok) {
        setMessages(prev => [...prev, { role: 'ai', text: `Error: ${data.error ?? 'Unknown error'}` }])
      } else {
        setMessages(prev => [...prev, { role: 'ai', text: data.response }])
      }
    } catch (err) {
      console.error('Chat fetch error:', err)
      setMessages(prev => [...prev, { role: 'ai', text: 'Sorry, something went wrong. Please try again.' }])
    } finally {
      setLoading(false)
    }
  }

  function handleKey(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  // Position chat window above or below the button, clamped to viewport
  const chatW = 340
  const showAbove = mounted && pos.y > 380
  const chatLeft = mounted
    ? Math.max(GAP, Math.min(pos.x, window.innerWidth - chatW - GAP))
    : 0
  const chatPlacement = mounted
    ? (showAbove
        ? { bottom: window.innerHeight - pos.y + GAP }
        : { top: pos.y + BTN + GAP })
    : { bottom: 96 }

  return (
    <>
      {/* Chat window */}
      {open && mounted && (
        <div
          className="fixed z-50 w-[340px] bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
          style={{ left: chatLeft, ...chatPlacement, maxHeight: 'calc(100vh - 120px)' }}
        >
          {/* Header */}
          <div className="bg-red-600 px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-xl">🤖</span>
              <div>
                <p className="text-white font-bold text-sm leading-tight">Japan AI Assistant</p>
                <p className="text-red-200 text-xs">Powered by Gemini</p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="text-red-200 hover:text-white transition-colors p-1 rounded-lg hover:bg-red-700"
              aria-label="Close chat"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50" style={{ minHeight: '280px', maxHeight: '400px' }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                {msg.role === 'ai' && (
                  <span className="text-base mr-2 flex-shrink-0 mt-0.5">🤖</span>
                )}
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-red-600 text-white rounded-br-sm'
                      : 'bg-white text-gray-800 border border-gray-100 shadow-sm rounded-bl-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <span className="text-base mr-2 flex-shrink-0 mt-0.5">🤖</span>
                <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-sm px-4 py-3">
                  <div className="flex gap-1.5 items-center">
                    <span className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 bg-red-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input */}
          <div className="p-3 bg-white border-t border-gray-100 flex-shrink-0">
            <div className="flex gap-2 items-end">
              <textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Ask about Japan life..."
                rows={1}
                className="flex-1 resize-none rounded-xl border border-gray-200 px-3 py-2.5 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent bg-gray-50 leading-snug"
                style={{ maxHeight: '96px' }}
                disabled={loading}
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                className="flex-shrink-0 w-10 h-10 bg-red-600 hover:bg-red-700 disabled:bg-gray-200 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-colors duration-200"
                aria-label="Send message"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
            <p className="text-[10px] text-gray-400 mt-1.5 text-center">Press Enter to send · Shift+Enter for new line</p>
          </div>
        </div>
      )}

      {/* Floating button */}
      <button
        onMouseDown={e => { e.preventDefault(); startDrag(e.clientX, e.clientY) }}
        onTouchStart={e => startDrag(e.touches[0].clientX, e.touches[0].clientY)}
        onClick={handleClick}
        style={{ left: pos.x, top: pos.y, visibility: mounted ? 'visible' : 'hidden' }}
        className={`fixed z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-colors duration-300 cursor-grab active:cursor-grabbing select-none touch-none ${
          open ? 'bg-gray-700 hover:bg-gray-800' : 'bg-red-600 hover:bg-red-700'
        }`}
        aria-label="Toggle AI chat"
      >
        {open ? (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <span className="text-2xl">🤖</span>
        )}
      </button>
    </>
  )
}
