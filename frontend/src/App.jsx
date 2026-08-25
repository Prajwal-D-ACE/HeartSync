import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, Heart, LogOut, Settings, ShieldCheck, Sparkles, UserRound } from 'lucide-react'

const API_URL = 'http://127.0.0.1:8000'

function Avatar({ character, large = false }) {
  return <div className={`avatar avatar-${character?.accent || 'A'} ${large ? 'avatar-large' : ''}`}>{character?.name?.[0]}</div>
}

function PageNav({ onBack, onHome, onProfile, onSettings }) {
  return <nav className="nav"><button className="icon-button" onClick={onBack || onHome} aria-label="Back"><ArrowLeft size={18} /></button><button className="brand brand-button" onClick={onHome}><Heart size={18} fill="currentColor" /> HeartSync</button><div className="nav-links"><button onClick={onProfile}><UserRound size={15} /> Profile</button><button onClick={onSettings}><Settings size={15} /> Settings</button></div></nav>
}

function Profile({ email, onBack, onHome, onSettings, characters }) {
  const connectionCount = characters.filter(character => Number(localStorage.getItem(`heartsync-score-${character.id}`)) > 0).length
  return <main className="subpage page-shell"><PageNav onBack={onBack} onHome={onHome} onProfile={() => {}} onSettings={onSettings} /><section className="profile-page"><div className="profile-avatar"><UserRound size={38} /></div><p className="eyebrow">Your HeartSync profile</p><h1>A place for<br /><em>your story.</em></h1><p className="profile-email">{email}</p><div className="stats-grid"><div><strong>{String(connectionCount).padStart(2, '0')}</strong><span>connections</span></div><div><strong>00</strong><span>dates planned</span></div><div><strong>01</strong><span>story started</span></div></div><div className="profile-section"><span className="profile-label">CONNECTIONS</span>{characters.filter(character => Number(localStorage.getItem(`heartsync-score-${character.id}`)) > 0).map(character => <div className="connection-row" key={character.id}><Avatar character={character} /><span>{character.name}</span><strong>{localStorage.getItem(`heartsync-score-${character.id}`)}%</strong></div>)}{connectionCount === 0 && <p className="muted-copy">Your first connection is waiting in Discover.</p>}</div></section></main>
}

function SettingsPage({ onBack, onHome, onProfile, onPrivacy, onLogout }) {
  const [notifications, setNotifications] = useState(() => localStorage.getItem('heartsync-notifications') !== 'off')
  function toggleNotifications() { const next = !notifications; setNotifications(next); localStorage.setItem('heartsync-notifications', next ? 'on' : 'off') }
  return <main className="subpage page-shell"><PageNav onBack={onBack} onHome={onHome} onProfile={onProfile} onSettings={() => {}} /><section className="settings-page"><p className="eyebrow">Preferences</p><h1>Make it<br /><em>yours.</em></h1><div className="settings-list"><div><div><strong>Conversation notifications</strong><span>Keep the spark visible between visits.</span></div><button className={`toggle ${notifications ? 'is-on' : ''}`} onClick={toggleNotifications} aria-label="Toggle notifications"><i /></button></div><button className="settings-link" onClick={onPrivacy}>Data & privacy <ArrowRight size={16} /></button><button className="settings-link" onClick={onLogout}>Sign out <LogOut size={16} /></button></div></section></main>
}

function Privacy({ onBack, onHome }) {
  return <main className="subpage page-shell"><PageNav onBack={onBack} onHome={onHome} onProfile={() => {}} onSettings={() => {}} /><section className="legal-page"><p className="eyebrow"><ShieldCheck size={14} /> Privacy policy</p><h1>Your story<br /><em>stays yours.</em></h1><p>HeartSync is a fictional simulation. This demo stores your sign-in email and conversation history locally through the app backend. We do not sell your information.</p><p>When an OpenAI key is configured, messages are sent to the selected AI provider to generate a reply. Never enter sensitive personal information into a fictional conversation.</p><p className="legal-date">Last updated August 2026</p></section></main>
}

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  function submit(event) {
    event.preventDefault()
    if (!email.includes('@') || password.length < 4) {
      setError('Enter a valid email and a password with at least 4 characters.')
      return
    }
    onLogin(email)
  }
  return <main className="login page-shell"><nav className="nav"><div className="brand"><Heart size={18} fill="currentColor" /> HeartSync</div><span className="nav-note">A small world of big feelings</span></nav><section className="login-layout"><div className="login-intro"><p className="eyebrow">Welcome back</p><h1>Your story<br /><em>continues here.</em></h1><p>Sign in to keep your conversations, connections, and little moments in one place.</p></div><form className="login-form" onSubmit={submit}><label>Email address<input type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="you@example.com" autoComplete="email" /></label><label>Password<input type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="At least 4 characters" autoComplete="current-password" /></label>{error && <p className="form-error">{error}</p>}<button className="primary-button login-button" type="submit">Enter HeartSync <ArrowRight size={17} /></button><p className="demo-note">This is a fictional simulation. No account is sent anywhere yet.</p></form></section><footer className="home-footer"><span>PRIVATE BY DEFAULT</span><span>WELCOME IN</span><span>TAKE YOUR TIME</span></footer></main>
}

function Home({ onStart, onProfile, onSettings }) {
  return <main className="home page-shell">
    <PageNav onHome={() => {}} onProfile={onProfile} onSettings={onSettings} /><span className="nav-note home-nav-note">A small world of big feelings</span>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow">Your next story starts here</p><h1>Meet someone<br /><em>worth knowing.</em></h1><p className="hero-text">HeartSync is a fictional dating simulation where every conversation opens a new little door.</p><button className="primary-button" onClick={onStart}>Meet the cast <ArrowRight size={17} /></button></div>
      <div className="hero-art"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="hero-card"><Sparkles size={18} /><span>three stories<br />waiting for you</span></div><div className="hero-scribble">♥</div></div>
    </section>
    <footer className="home-footer"><span>FICTIONAL CHARACTERS</span><span>01 / 03</span><span>TAKE YOUR TIME</span></footer>
  </main>
}

function Discover({ characters, onSelect, onBack, onLogout, onProfile, onSettings }) {
  return <main className="discover page-shell"><PageNav onBack={onBack} onHome={onBack} onProfile={onProfile} onSettings={onSettings} /><section className="discover-heading"><p className="eyebrow">The cast</p><h1>Who catches<br /><em>your eye?</em></h1><p>There is no perfect choice. Just a first impression.</p></section><div className="character-grid">{characters.map((character, index) => <article className="character-card" key={character.id} style={{ '--delay': `${index * 100}ms` }}><div className="card-top"><span className="availability">AVAILABLE NOW</span><Avatar character={character} large /></div><div className="card-info"><p className="card-index">{String(index + 1).padStart(2, '0')}</p><h2>{character.name}, {character.age}</h2><p>{character.tagline}</p><div className="tags">{character.interests.split(', ').slice(0, 3).map(tag => <span key={tag}>{tag}</span>)}</div><button className="text-button" onClick={() => onSelect(character)}>Start a conversation <ArrowRight size={15} /></button></div></article>)}</div></main>
}

function Chat({ character, onBack }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [score, setScore] = useState(() => Number(localStorage.getItem(`heartsync-score-${character.id}`)) || 12)
  useEffect(() => { fetch(`${API_URL}/characters/${character.id}/messages`).then(response => response.ok ? response.json() : []).then(history => setMessages(history.map(item => ({ sender: item.sender, text: item.message })))).catch(() => {}) }, [character.id])
  async function sendMessage(event) { event?.preventDefault(); if (!input.trim() || loading) return; const text = input.trim(); const nextScore = Math.min(99, score + 3); setScore(nextScore); localStorage.setItem(`heartsync-score-${character.id}`, nextScore); setInput(''); setMessages(current => [...current, { sender: 'user', text }]); setLoading(true); try { const response = await fetch(`${API_URL}/chat`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ character_id: character.id, message: text }) }); const data = await response.json(); setMessages(current => [...current, { sender: 'ai', text: data.response || 'I lost my train of thought. Try that again?' }]) } catch { setMessages(current => [...current, { sender: 'ai', text: 'I cannot reach the conversation right now. Is the backend running?' }]) } finally { setLoading(false) } }
  function usePrompt(prompt) { setInput(prompt); document.querySelector('.composer input')?.focus() }
  return <main className="chat page-shell"><nav className="nav"><button className="icon-button" onClick={onBack} aria-label="Back"><ArrowLeft size={18} /></button><div className="chat-person"><Avatar character={character} /><div><strong>{character.name}</strong><small>fictional character · online</small></div></div><div className="relationship"><Heart size={15} fill="currentColor" /> {score}% chemistry</div></nav><section className="chat-layout"><aside className="profile-rail"><Avatar character={character} large /><p className="eyebrow">A little about them</p><h1>{character.name}</h1><p>{character.bio}</p><div className="profile-rule" /><span className="profile-label">CHEMISTRY</span><div className="score-line"><i style={{ width: `${score}%` }} /></div><strong className="score-number">{score}%</strong><span className="profile-label">INTERESTS</span><p className="interest-list">{character.interests}</p></aside><section className="conversation"><div className="conversation-head"><div><span className="eyebrow">First hello</span><h2>See where it goes.</h2></div><span className="message-count">{messages.length} messages</span></div><div className="prompt-row">{[`What makes you happy?`, `Tell me about your day.`, `What are you into?`].map(prompt => <button key={prompt} onClick={() => usePrompt(prompt)}>{prompt}</button>)}</div><div className="messages">{messages.length === 0 && <div className="empty-message"><Sparkles size={19} /><p>Say hello to {character.name}.<br /><span>Every good story has an opening line.</span></p></div>}{messages.map((message, index) => <div className={`message-row ${message.sender === 'user' ? 'from-user' : ''}`} key={`${message.text}-${index}`}><div className="message-bubble">{message.text}</div></div>)}{loading && <div className="typing"><span /><span /><span /> {character.name} is thinking</div>}</div><form className="composer" onSubmit={sendMessage}><input value={input} onChange={event => setInput(event.target.value)} placeholder={`Write to ${character.name}...`} maxLength={2000} /><button className="send-button" disabled={loading || !input.trim()} aria-label="Send message"><ArrowRight size={18} /></button></form></section></section></main>
}

export default function App() { const [user, setUser] = useState(() => localStorage.getItem('heartsync-user')); const [page, setPage] = useState(user ? 'home' : 'login'); const [characters, setCharacters] = useState([]); const [selected, setSelected] = useState(null); useEffect(() => { fetch(`${API_URL}/characters`).then(response => response.json()).then(setCharacters).catch(() => setCharacters([])) }, []); function login(email) { localStorage.setItem('heartsync-user', email); setUser(email); setPage('home') } function logout() { localStorage.removeItem('heartsync-user'); setUser(null); setPage('login') } if (!user) return <Login onLogin={login} />; if (page === 'chat' && selected) return <Chat character={selected} onBack={() => setPage('discover')} />; if (page === 'discover') return <Discover characters={characters} onSelect={character => { setSelected(character); setPage('chat') }} onBack={() => setPage('home')} onProfile={() => setPage('profile')} onSettings={() => setPage('settings')} />; if (page === 'profile') return <Profile email={user} characters={characters} onBack={() => setPage('home')} onHome={() => setPage('home')} onSettings={() => setPage('settings')} />; if (page === 'settings') return <SettingsPage onBack={() => setPage('home')} onHome={() => setPage('home')} onProfile={() => setPage('profile')} onPrivacy={() => setPage('privacy')} onLogout={logout} />; if (page === 'privacy') return <Privacy onBack={() => setPage('settings')} onHome={() => setPage('home')} />; return <Home onStart={() => setPage('discover')} onProfile={() => setPage('profile')} onSettings={() => setPage('settings')} /> }
