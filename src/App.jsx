import { useEffect, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../firebase'
import AuthScreen from './pages/AuthScreen'
import Dashboard from './pages/Dashboard'
import FarmsScreen from './pages/FarmsScreen'
import AlertsScreen from './pages/AlertsScreen'
import ProfileScreen from './pages/ProfileScreen'
import { useFarms } from './hooks/useFarms'

export default function App() {
  const [user, setUser] = useState(undefined)
  const [tab, setTab] = useState('dashboard')

  useEffect(() => {
    return onAuthStateChanged(auth, setUser)
  }, [])

  if (user === undefined) return (
    <div style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', background:'#f0f7f0' }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ fontSize:48, marginBottom:16 }}>🌾</div>
        <div style={{ width:32, height:32, border:'3px solid #e0ede0', borderTopColor:'#2d7a4f', borderRadius:'50%', animation:'spin 0.8s linear infinite', margin:'0 auto' }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    </div>
  )

  if (!user) return <AuthScreen />
  return <AppShell user={user} tab={tab} setTab={setTab} />
}

function AppShell({ user, tab, setTab }) {
  const { farms, addFarm, removeFarm } = useFarms(user.uid)
  const alertCount = 2

  const navSections = [
    {
      title: 'MAIN',
      items: [
        { key:'dashboard', icon:'⊞', label:'Dashboard' },
        { key:'farms',     icon:'📍', label:'My Farms'  },
      ]
    },
    {
      title: 'MONITORING',
      items: [
        { key:'alerts', icon:'🔔', label:'Alerts', badge: alertCount },
        { key:'forecast', icon:'📊', label:'Forecast' },
      ]
    },
    {
      title: 'ACCOUNT',
      items: [
        { key:'profile', icon:'👤', label:'Profile' },
      ]
    }
  ]

  const allTabs = ['dashboard','farms','alerts','forecast','profile']

  return (
    <div style={{ display:'flex', height:'100vh', background:'#f5f7f5', overflow:'hidden', fontFamily:'-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif' }}>
      <style>{`
        @keyframes spin { to { transform: rotate(360deg) } }
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #dde8dd; border-radius: 4px; }
        button { font-family: inherit; }
        input, select { font-family: inherit; }
      `}</style>

      {/* Sidebar */}
      <aside style={{
        width: 220, background:'#fff',
        borderRight:'1px solid #e8f0e8',
        display:'flex', flexDirection:'column',
        flexShrink:0, padding:'0 0 16px',
        boxShadow: '2px 0 8px rgba(0,0,0,0.04)'
      }}>
        {/* Logo */}
        <div style={{ padding:'20px 20px 16px', borderBottom:'1px solid #edf3ed' }}>
          <div style={{ display:'flex', alignItems:'center', gap:10 }}>
            <div style={{ width:36, height:36, borderRadius:10, background:'linear-gradient(135deg,#1a6b3c,#2d9e5f)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:18, flexShrink:0 }}>🌾</div>
            <div>
              <p style={{ fontWeight:800, fontSize:14, color:'#1a3a1a', margin:0, letterSpacing:-0.3 }}>FarmAlert</p>
              <p style={{ fontSize:11, color:'#7a9a7a', margin:0 }}>Weather Portal</p>
            </div>
          </div>
        </div>

        {/* Nav sections */}
        <nav style={{ flex:1, padding:'12px 10px', overflowY:'auto', display:'flex', flexDirection:'column', gap:16 }}>
          {navSections.map(section => (
            <div key={section.title}>
              <p style={{ fontSize:10, color:'#aac0aa', fontWeight:700, letterSpacing:1.2, margin:'0 8px 6px', textTransform:'uppercase' }}>
                {section.title}
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:2 }}>
                {section.items.map(({ key, icon, label, badge }) => (
                  <button key={key} onClick={() => setTab(key)} style={{
                    display:'flex', alignItems:'center', gap:10, padding:'9px 10px',
                    borderRadius:9, border:'none', cursor:'pointer', width:'100%', textAlign:'left',
                    background: tab===key ? '#eaf5ee' : 'transparent',
                    transition:'all 0.15s',
                    borderLeft: tab===key ? '3px solid #2d9e5f' : '3px solid transparent',
                  }}>
                    <span style={{ fontSize:16 }}>{icon}</span>
                    <span style={{ fontSize:13, fontWeight: tab===key ? 600 : 400, color: tab===key ? '#1a6b3c' : '#4a6a4a', flex:1 }}>
                      {label}
                    </span>
                    {badge > 0 && (
                      <span style={{ background:'#e8a020', color:'#fff', fontSize:10, fontWeight:700, minWidth:18, height:18, borderRadius:20, display:'flex', alignItems:'center', justifyContent:'center', padding:'0 4px' }}>
                        {badge}
                      </span>
                    )}
                    {section.items.length > 0 && !badge && key !== 'dashboard' && key !== 'farms' && (
                      <span style={{ color:'#c0d4c0', fontSize:14 }}>›</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* Help box */}
        <div style={{ margin:'0 10px 12px', background:'linear-gradient(135deg,#1a6b3c,#2d9e5f)', borderRadius:12, padding:'14px 14px' }}>
          <p style={{ fontSize:13, fontWeight:700, color:'#fff', margin:'0 0 4px' }}>Need help?</p>
          <p style={{ fontSize:11, color:'rgba(255,255,255,0.75)', margin:'0 0 10px' }}>Contact our support team or visit our help centre.</p>
          <button style={{ background:'rgba(255,255,255,0.2)', color:'#fff', border:'1px solid rgba(255,255,255,0.3)', borderRadius:8, padding:'6px 14px', fontSize:12, fontWeight:600, cursor:'pointer', width:'100%' }}>
            Get Support
          </button>
        </div>

        {/* User */}
        <div style={{ padding:'10px 14px', borderTop:'1px solid #edf3ed', display:'flex', alignItems:'center', gap:10 }}>
          <div style={{ width:32, height:32, borderRadius:'50%', background:'linear-gradient(135deg,#1a6b3c,#2d9e5f)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, color:'#fff', fontWeight:700, flexShrink:0 }}>
            {(user.displayName || user.email)?.[0]?.toUpperCase()}
          </div>
          <div style={{ overflow:'hidden', flex:1 }}>
            <p style={{ fontSize:12, fontWeight:600, color:'#1a3a1a', margin:0, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
              {user.displayName || user.email?.split('@')[0]}
            </p>
            <p style={{ fontSize:10, color:'#7a9a7a', margin:0, whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis' }}>
              {user.email}
            </p>
          </div>
          <span style={{ color:'#aac0aa', fontSize:16, cursor:'pointer' }}>···</span>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex:1, overflowY:'auto', background:'#f5f7f5' }}>
        {tab === 'dashboard' && <Dashboard farms={farms} />}
        {tab === 'farms'     && <FarmsScreen farms={farms} addFarm={addFarm} removeFarm={removeFarm} />}
        {tab === 'alerts'    && <AlertsScreen farms={farms} />}
        {tab === 'forecast'  && <Dashboard farms={farms} />}
        {tab === 'profile'   && <ProfileScreen user={user} />}
      </main>
    </div>
  )
}