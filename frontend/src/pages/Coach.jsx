import { useState } from 'react'
import {
  Bot, Sparkles, MessageCircle, Send, Dumbbell, Utensils,
  Target, TrendingUp, Clock3, LockKeyhole,
} from 'lucide-react'
import './Coach.css'

const suggestions = [
  { icon: Utensils, title: 'Improve my nutrition', prompt: 'Help me improve my daily nutrition.' },
  { icon: Dumbbell, title: 'Plan a workout', prompt: 'Help me plan a workout for my fitness goal.' },
  { icon: Target, title: 'Build consistency', prompt: 'How can I stay consistent with my fitness routine?' },
]

export default function Coach() {
  const [message, setMessage] = useState('')
  const [notice, setNotice] = useState('')

  function choosePrompt(prompt) {
    setMessage(prompt)
    setNotice('')
  }

  function submitMessage(event) {
    event.preventDefault()
    if (!message.trim()) return
    setNotice('Your message is ready. AI Coach responses will be enabled after the FastAPI and Gemini service is connected.')
  }

  return (
    <main className="coach-page">
      <header className="coach-header">
        <div>
          <p className="coach-eyebrow">YOUR PERSONAL FITNESS ASSISTANT</p>
          <h1>AI <span>Coach</span></h1>
          <p className="coach-subtitle">Guidance for your nutrition, workouts, and everyday progress.</p>
        </div>
        <div className="coach-header-mark"><Bot size={26} /></div>
      </header>

      <section className="coach-welcome-card">
        <div className="coach-welcome-icon"><Sparkles size={24} /></div>
        <div className="coach-welcome-copy">
          <span className="coach-status"><i /> COACH WORKSPACE</span>
          <h2>Your fitness journey, with a plan.</h2>
          <p>Ask about meals, training, recovery, or building sustainable habits. The connected coach will use your saved GYM-tracker data to give relevant guidance.</p>
        </div>
      </section>

      <section className="coach-prompts-section">
        <div className="coach-section-title">
          <div><h2>Start with a goal</h2><p>Choose a topic to prepare your first message.</p></div>
          <span className="coach-section-tag">SUGGESTED</span>
        </div>
        <div className="coach-prompt-grid">
          {suggestions.map(({ icon: Icon, title, prompt }) => (
            <button className="coach-prompt-card" key={title} onClick={() => choosePrompt(prompt)} type="button">
              <span className="coach-prompt-icon"><Icon size={20} /></span>
              <strong>{title}</strong>
              <span className="coach-prompt-arrow"><MessageCircle size={16} /></span>
            </button>
          ))}
        </div>
      </section>

      <section className="coach-chat-card">
        <div className="coach-chat-heading">
          <div className="coach-chat-avatar"><Bot size={20} /></div>
          <div><h2>Conversation</h2><p>Personalized coaching chat</p></div>
          <span className="coach-beta-label">PREPARING</span>
        </div>

        <div className="coach-chat-empty">
          <div className="coach-empty-symbol"><MessageCircle size={24} /></div>
          <h3>Your coaching conversation starts here</h3>
          <p>Once the AI service is connected, you’ll be able to ask questions and receive responses based on your goals and tracked progress.</p>
        </div>

        {notice && <div className="coach-notice" role="status"><LockKeyhole size={16} /><p>{notice}</p></div>}

        <form className="coach-composer" onSubmit={submitMessage}>
          <textarea value={message} onChange={e => { setMessage(e.target.value); setNotice('') }} placeholder="Ask your coach about nutrition, training, or habits…" rows={2} />
          <button type="submit" aria-label="Prepare message" disabled={!message.trim()}><Send size={18} /></button>
        </form>
        <p className="coach-disclaimer"><LockKeyhole size={13} /> AI responses are not connected yet. No generated advice is shown in this frontend stage.</p>
      </section>
    </main>
  )
}
