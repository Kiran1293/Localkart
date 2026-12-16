import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, MessageSquare, Send, X } from 'lucide-react'
import { useMarket } from '../../context/MarketContext.jsx'
import { useLocationArea } from '../../context/LocationContext.jsx'
import { getBotReply } from '../../services/chatbotService.js'
import { BRAND_NAME } from '../../data/brand.js'
import { USE_MOCK } from '../../services/apiClient.js'

const WELCOME = { from: 'bot', text: 'Hello! Ask me about product availability, nearby shops, enquiries or reservations.', links: [] }
const QUICK = ['Is rice available?', 'Shops near me', 'How do I reserve a product?', 'How do I send an enquiry?']

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState([WELCOME])
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const { data, add } = useMarket()
  const { nearbyShops, area } = useLocationArea()
  const end = useRef(null)

  useEffect(() => { end.current?.scrollIntoView({ block: 'nearest' }) }, [messages, open])

  const send = async (message) => {
    if (!message.trim() || busy) return
    setBusy(true)
    setText('')
    setMessages((m) => [...m, { from: 'user', text: message }])
    try {
      const reply = await getBotReply(message, { data, nearbyShops, areaLabel: area.label })
      setMessages((m) => [...m, { from: 'bot', ...reply }])
      if (USE_MOCK) await add('chatLogs', { topic: reply.topic }) // the real backend logs its own chats
    } catch {
      setMessages((m) => [...m, { from: 'bot', text: 'The chat service could not be reached. Try again shortly.' }])
    }
    setBusy(false)
  }

  const questions = [...new Set([...QUICK, ...data.faqs.map((f) => f.question)])]

  return (
    <div className="chatbot">
      {open && (
        <section className="chat-window" aria-label="Support chat" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
          <header>
            <Bot size={22} />
            <div><strong>{BRAND_NAME} Help</strong><small>{USE_MOCK ? 'Sample replies, not live AI' : 'Support assistant'}</small></div>
            <button className="icon-btn" onClick={() => setOpen(false)} aria-label="Close chat"><X size={18} /></button>
          </header>
          <div className="chat-messages" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`bubble bubble-${m.from}`}>
                {m.text}
                {m.links?.map((l) => <Link key={l.to} to={l.to} onClick={() => setOpen(false)}>{l.label}</Link>)}
              </div>
            ))}
            <div ref={end} />
          </div>
          <div className="chat-quick">
            {questions.map((q) => <button key={q} onClick={() => send(q)}>{q}</button>)}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); send(text) }}>
            <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type your question" aria-label="Your question" autoFocus />
            <button className="btn btn-accent btn-sm" aria-label="Send" disabled={busy}><Send size={17} /></button>
          </form>
        </section>
      )}
      <button className="chat-fab" onClick={() => setOpen((o) => !o)} aria-label={open ? 'Close support chat' : 'Open support chat'} aria-expanded={open}>
        {open ? <X /> : <MessageSquare />}
      </button>
    </div>
  )
}
