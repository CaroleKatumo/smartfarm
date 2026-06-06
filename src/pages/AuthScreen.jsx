import { useState } from 'react'
import { auth } from '../../firebase'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile
} from 'firebase/auth'

export default function AuthScreen() {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [pass, setPass] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [err, setErr] = useState('')
  const [focused, setFocused] = useState('')

  const submit = async () => {
    setErr('')
    setLoading(true)
    try {
      if (mode === 'login') {
        await signInWithEmailAndPassword(auth, email, pass)
      } else {
        if (!name) { setErr('Please enter your name'); setLoading(false); return }
        const cred = await createUserWithEmailAndPassword(auth, email, pass)
        await updateProfile(cred.user, { displayName: name })
      }
    } catch (e) {
      setErr(e.message.replace('Firebase: ', '').replace(/\(auth.*\)/, '').trim())
    } finally {
      setLoading(false)
    }
  }

  const styles = `
    @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;700&family=DM+Sans:wght@300;400;500&display=swap');

    * { box-sizing: border-box; margin: 0; padding: 0; }

    .auth-root {
      min-height: 100vh;
      display: flex;
      font-family: 'DM Sans', sans-serif;
      background: #1a1208;
    }

    /* LEFT PANEL */
    .auth-left {
      flex: 1.1;
      position: relative;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: flex-end;
      padding: 3rem;
    }
    .auth-left-bg {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(to bottom, rgba(10,20,5,0.3) 0%, rgba(10,20,5,0.75) 100%),
        url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80') center/cover no-repeat;
    }
    .auth-left-noise {
      position: absolute;
      inset: 0;
      opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
    }
    .auth-left-content {
      position: relative;
      z-index: 1;
    }
    .auth-left-tag {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: rgba(255,255,255,0.12);
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.18);
      border-radius: 100px;
      padding: 5px 12px 5px 8px;
      font-size: 11px;
      color: #d4f5c0;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      margin-bottom: 20px;
      width: fit-content;
    }
    .auth-left-tag span { font-size: 14px; }
    .auth-left-headline {
      font-family: 'Playfair Display', serif;
      font-size: clamp(2rem, 3vw, 2.8rem);
      font-weight: 700;
      color: #fff;
      line-height: 1.2;
      margin-bottom: 14px;
      letter-spacing: -0.5px;
    }
    .auth-left-headline em {
      font-style: italic;
      color: #a3e070;
    }
    .auth-left-sub {
      color: rgba(255,255,255,0.6);
      font-size: 14px;
      line-height: 1.6;
      max-width: 340px;
      font-weight: 300;
      margin-bottom: 2rem;
    }
    .auth-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    .auth-pill {
      background: rgba(255,255,255,0.08);
      border: 1px solid rgba(255,255,255,0.14);
      border-radius: 100px;
      padding: 5px 12px;
      font-size: 12px;
      color: rgba(255,255,255,0.7);
      display: flex;
      align-items: center;
      gap: 5px;
    }

    /* RIGHT PANEL */
    .auth-right {
      flex: 0.9;
      background: #faf8f4;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2.5rem 2rem;
      position: relative;
    }
    .auth-right::before {
      content: '';
      position: absolute;
      top: -60px; right: -60px;
      width: 200px; height: 200px;
      border-radius: 50%;
      background: radial-gradient(circle, #d4f5c0 0%, transparent 70%);
      opacity: 0.5;
      pointer-events: none;
    }
    .auth-right::after {
      content: '';
      position: absolute;
      bottom: -40px; left: -40px;
      width: 160px; height: 160px;
      border-radius: 50%;
      background: radial-gradient(circle, #c6f0a0 0%, transparent 70%);
      opacity: 0.4;
      pointer-events: none;
    }
    .auth-form-wrap {
      width: 100%;
      max-width: 380px;
      position: relative;
      z-index: 1;
    }

    /* Logo */
    .auth-logo {
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 32px;
    }
    .auth-logo-icon {
      width: 40px; height: 40px;
      background: #166534;
      border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 20px;
      box-shadow: 0 4px 12px rgba(22,101,52,0.3);
    }
    .auth-logo-text {
      font-family: 'Playfair Display', serif;
      font-size: 22px;
      font-weight: 700;
      color: #1a1208;
      letter-spacing: -0.3px;
    }

    /* Heading */
    .auth-heading {
      font-family: 'Playfair Display', serif;
      font-size: 26px;
      font-weight: 700;
      color: #1a1208;
      margin-bottom: 6px;
      letter-spacing: -0.4px;
    }
    .auth-subheading {
      color: #8a7f72;
      font-size: 13.5px;
      margin-bottom: 28px;
      font-weight: 300;
    }

    /* Tabs */
    .auth-tabs {
      display: flex;
      gap: 0;
      margin-bottom: 26px;
      border-bottom: 2px solid #e8e2d8;
    }
    .auth-tab {
      flex: 1;
      padding: 9px 0;
      font-size: 13.5px;
      font-weight: 500;
      background: none;
      border: none;
      border-bottom: 2px solid transparent;
      margin-bottom: -2px;
      cursor: pointer;
      color: #a89e94;
      transition: all 0.18s;
      font-family: 'DM Sans', sans-serif;
      letter-spacing: 0.01em;
    }
    .auth-tab.active {
      color: #166534;
      border-bottom-color: #166534;
    }

    /* Field */
    .auth-field { margin-bottom: 16px; }
    .auth-label {
      display: block;
      font-size: 11.5px;
      font-weight: 500;
      color: #8a7f72;
      margin-bottom: 6px;
      letter-spacing: 0.06em;
      text-transform: uppercase;
    }
    .auth-input-wrap { position: relative; }
    .auth-input-icon {
      position: absolute;
      left: 12px; top: 50%;
      transform: translateY(-50%);
      font-size: 15px;
      pointer-events: none;
      opacity: 0.5;
    }
    .auth-input {
      width: 100%;
      background: #fff;
      border: 1.5px solid #e3ddd5;
      border-radius: 10px;
      padding: 11px 12px 11px 38px;
      color: #1a1208;
      font-size: 14px;
      outline: none;
      transition: border-color 0.15s, box-shadow 0.15s;
      font-family: 'DM Sans', sans-serif;
    }
    .auth-input:focus {
      border-color: #16a34a;
      box-shadow: 0 0 0 3px rgba(22,163,74,0.1);
    }
    .auth-input::placeholder { color: #c5bdb5; }

    /* Error */
    .auth-error {
      background: #fff5f5;
      border: 1.5px solid #fecaca;
      border-radius: 9px;
      padding: 10px 12px;
      margin-bottom: 14px;
      color: #dc2626;
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 7px;
    }

    /* Button */
    .auth-btn {
      width: 100%;
      padding: 13px;
      border-radius: 10px;
      font-size: 14.5px;
      font-weight: 600;
      background: #166534;
      color: #fff;
      border: none;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      letter-spacing: 0.01em;
      position: relative;
      overflow: hidden;
      transition: transform 0.12s, box-shadow 0.12s;
      box-shadow: 0 4px 14px rgba(22,101,52,0.35);
      margin-top: 4px;
    }
    .auth-btn:not(:disabled):hover {
      transform: translateY(-1px);
      box-shadow: 0 6px 20px rgba(22,101,52,0.4);
    }
    .auth-btn:not(:disabled):active { transform: translateY(0); }
    .auth-btn:disabled { background: #86efac; box-shadow: none; cursor: not-allowed; }
    .auth-btn-shimmer {
      position: absolute;
      inset: 0;
      background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.15) 50%, transparent 60%);
      animation: shimmer 2s infinite;
    }
    @keyframes shimmer {
      0% { transform: translateX(-100%); }
      100% { transform: translateX(100%); }
    }

    /* Switch link */
    .auth-switch {
      text-align: center;
      margin-top: 18px;
      font-size: 13px;
      color: #8a7f72;
    }
    .auth-switch-link {
      color: #16a34a;
      cursor: pointer;
      font-weight: 500;
      text-decoration: underline;
      text-underline-offset: 2px;
    }

    /* Footer */
    .auth-footer {
      text-align: center;
      margin-top: 24px;
      font-size: 11px;
      color: #b5ada5;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 5px;
    }
    .auth-footer-dot {
      width: 3px; height: 3px;
      background: #c5bdb5;
      border-radius: 50%;
    }

    /* Mobile */
    @media (max-width: 700px) {
      .auth-left { display: none; }
      .auth-right { padding: 2rem 1.25rem; }
    }
  `

  const fieldIcon = { name: '👤', email: '✉', pass: '🔒' }

  return (
    <>
      <style>{styles}</style>
      <div className="auth-root">

        {/* Left decorative panel */}
        <div className="auth-left">
          <div className="auth-left-bg" />
          <div className="auth-left-noise" />
          <div className="auth-left-content">
            <div className="auth-left-tag">
              <span>🌦</span> Smart weather alerts
            </div>
            <h2 className="auth-left-headline">
              Farm smarter,<br />not <em>harder</em>
            </h2>
            <p className="auth-left-sub">
              Real-time weather intelligence tailored to your crops and location. Know before the storm hits.
            </p>
            <div className="auth-pills">
              {['🌧 Rain forecasts', '🌡 Temperature alerts', '💨 Wind warnings', '🌱 Crop insights'].map(p => (
                <div key={p} className="auth-pill">{p}</div>
              ))}
            </div>
          </div>
        </div>

        {/* Right form panel */}
        <div className="auth-right">
          <div className="auth-form-wrap">

            <div className="auth-logo">
              <div className="auth-logo-icon">🌾</div>
              <span className="auth-logo-text">FarmAlert</span>
            </div>

            <h1 className="auth-heading">
              {mode === 'login' ? 'Welcome back' : 'Get started'}
            </h1>
            <p className="auth-subheading">
              {mode === 'login'
                ? 'Sign in to your farm dashboard'
                : 'Create your free account today'}
            </p>

            {/* Tabs */}
            <div className="auth-tabs">
              {['login', 'register'].map(m => (
                <button
                  key={m}
                  className={`auth-tab${mode === m ? ' active' : ''}`}
                  onClick={() => { setMode(m); setErr('') }}
                >
                  {m === 'login' ? 'Sign In' : 'Register'}
                </button>
              ))}
            </div>

            {/* Fields */}
            {mode === 'register' && (
              <div className="auth-field">
                <label className="auth-label">Full Name</label>
                <div className="auth-input-wrap">
                  <span className="auth-input-icon">👤</span>
                  <input
                    className="auth-input"
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="e.g. Jane Wanjiku"
                    onKeyDown={e => e.key === 'Enter' && submit()}
                  />
                </div>
              </div>
            )}

            <div className="auth-field">
              <label className="auth-label">Email Address</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">✉</span>
                <input
                  className="auth-input"
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="farmer@example.com"
                  onKeyDown={e => e.key === 'Enter' && submit()}
                />
              </div>
            </div>

            <div className="auth-field">
              <label className="auth-label">Password</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">🔒</span>
                <input
                  className="auth-input"
                  type="password"
                  value={pass}
                  onChange={e => setPass(e.target.value)}
                  placeholder="••••••••"
                  onKeyDown={e => e.key === 'Enter' && submit()}
                />
              </div>
            </div>

            {err && (
              <div className="auth-error">
                <span>⚠</span> {err}
              </div>
            )}

            <button className="auth-btn" onClick={submit} disabled={loading}>
              {!loading && <span className="auth-btn-shimmer" />}
              {loading ? 'Please wait…' : mode === 'login' ? 'Sign In →' : 'Create Account →'}
            </button>

            <p className="auth-switch">
              {mode === 'login'
                ? <>No account? <span className="auth-switch-link" onClick={() => setMode('register')}>Register free</span></>
                : <>Have an account? <span className="auth-switch-link" onClick={() => setMode('login')}>Sign in</span></>
              }
            </p>

            <div className="auth-footer">
              <span>🔒 Firebase Auth</span>
              <span className="auth-footer-dot" />
              <span>End-to-end encrypted</span>
              <span className="auth-footer-dot" />
              <span>Free forever</span>
            </div>

          </div>
        </div>
      </div>
    </>
  )
}