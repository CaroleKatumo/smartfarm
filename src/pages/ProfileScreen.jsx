import { useState } from 'react'
import { signOut, updateProfile } from 'firebase/auth'
import { auth } from '../../firebase'

export default function ProfileScreen({ user }) {
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user.displayName || '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  const handleSave = async () => {
    setSaving(true)
    await updateProfile(auth.currentUser, { displayName: name })
    setSaving(false)
    setSaved(true)
    setEditing(false)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleLogout = () => signOut(auth)

  const initials = (user.displayName || user.email || 'F')
    .split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)

  return (
    <div style={{ padding:'28px 32px', maxWidth:700, fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif' }}>

      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:24, fontWeight:800, color:'#1a3a1a', margin:0 }}>Profile</h1>
        <p style={{ color:'#7a9a7a', fontSize:13, marginTop:4 }}>Manage your account settings</p>
      </div>

      {/* Profile card */}
      <div style={{ background:'#fff', border:'1px solid #e8f0e8', borderRadius:16, padding:'28px', marginBottom:16, boxShadow:'0 2px 8px rgba(0,0,0,0.03)' }}>
        <div style={{ display:'flex', alignItems:'center', gap:20, marginBottom:24 }}>
          <div style={{ width:72, height:72, borderRadius:'50%', background:'linear-gradient(135deg,#1a6b3c,#2d9e5f)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:26, color:'#fff', fontWeight:700, flexShrink:0 }}>
            {initials}
          </div>
          <div>
            <p style={{ fontSize:20, fontWeight:800, color:'#1a3a1a', margin:'0 0 4px' }}>
              {user.displayName || 'Farmer'}
            </p>
            <p style={{ fontSize:13, color:'#7a9a7a', margin:'0 0 8px' }}>{user.email}</p>
            <span style={{ background:'#eaf5ee', color:'#1a7a4a', fontSize:11, fontWeight:600, padding:'3px 12px', borderRadius:20 }}>
              Free Plan
            </span>
          </div>
        </div>

        {/* Edit name */}
        <div style={{ borderTop:'1px solid #f0f5f0', paddingTop:20 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
            <p style={{ fontSize:13, fontWeight:700, color:'#1a3a1a', margin:0 }}>Display Name</p>
            {!editing && (
              <button onClick={() => setEditing(true)} style={{ background:'transparent', border:'1px solid #dde8dd', borderRadius:8, padding:'5px 14px', fontSize:12, color:'#4a6a4a', cursor:'pointer', fontWeight:500 }}>
                Edit
              </button>
            )}
          </div>
          {editing ? (
            <div style={{ display:'flex', gap:8 }}>
              <input value={name} onChange={e => setName(e.target.value)}
                style={{ flex:1, background:'#f8fbf8', border:'1px solid #c0e0cc', borderRadius:9, padding:'10px 14px', fontSize:14, color:'#1a3a1a', outline:'none' }}
                placeholder="Your name" />
              <button onClick={handleSave} disabled={saving} style={{ background:'#2d9e5f', color:'#fff', border:'none', borderRadius:9, padding:'10px 18px', fontSize:13, fontWeight:600, cursor:'pointer' }}>
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button onClick={() => setEditing(false)} style={{ background:'#f5f7f5', color:'#7a9a7a', border:'1px solid #dde8dd', borderRadius:9, padding:'10px 14px', fontSize:13, cursor:'pointer' }}>
                Cancel
              </button>
            </div>
          ) : (
            <p style={{ fontSize:15, color:'#4a6a4a', margin:0, background:'#f8fbf8', borderRadius:9, padding:'10px 14px' }}>
              {user.displayName || '—'}
            </p>
          )}
          {saved && <p style={{ fontSize:12, color:'#2d9e5f', marginTop:8 }}>✓ Name updated successfully</p>}
        </div>

        {/* Email (read-only) */}
        <div style={{ borderTop:'1px solid #f0f5f0', paddingTop:20, marginTop:16 }}>
          <p style={{ fontSize:13, fontWeight:700, color:'#1a3a1a', margin:'0 0 10px' }}>Email Address</p>
          <p style={{ fontSize:15, color:'#7a9a7a', margin:0, background:'#f8fbf8', borderRadius:9, padding:'10px 14px' }}>
            {user.email}
          </p>
          <p style={{ fontSize:11, color:'#aac0aa', marginTop:6 }}>Email cannot be changed</p>
        </div>
      </div>

      {/* Settings menu */}
      <div style={{ background:'#fff', border:'1px solid #e8f0e8', borderRadius:16, overflow:'hidden', marginBottom:16, boxShadow:'0 2px 8px rgba(0,0,0,0.03)' }}>
        {[
          ['🔔', 'Notification Settings', 'Manage alert preferences'],
          ['🌾', 'Farm Management', 'Add or edit your farms'],
          ['🌦', 'Weather Source', 'Configure API settings'],
          ['🔒', 'Security', 'Password & account security'],
          ['📜', 'Terms & Privacy', 'Legal information'],
        ].map(([icon, title, sub], i, arr) => (
          <div key={title} style={{
            display:'flex', alignItems:'center', gap:14, padding:'14px 20px',
            borderBottom: i < arr.length-1 ? '1px solid #f0f5f0' : 'none',
            cursor:'pointer', transition:'background 0.15s'
          }}
            onMouseEnter={e => e.currentTarget.style.background='#f8fbf8'}
            onMouseLeave={e => e.currentTarget.style.background='transparent'}
          >
            <span style={{ fontSize:20 }}>{icon}</span>
            <div style={{ flex:1 }}>
              <p style={{ fontSize:13, fontWeight:600, color:'#1a3a1a', margin:'0 0 2px' }}>{title}</p>
              <p style={{ fontSize:12, color:'#aac0aa', margin:0 }}>{sub}</p>
            </div>
            <span style={{ color:'#c0d4c0', fontSize:18 }}>›</span>
          </div>
        ))}
      </div>

      {/* Account info */}
      <div style={{ background:'#fff', border:'1px solid #e8f0e8', borderRadius:16, padding:'16px 20px', marginBottom:16, boxShadow:'0 2px 8px rgba(0,0,0,0.03)' }}>
        <p style={{ fontSize:12, color:'#aac0aa', fontWeight:700, textTransform:'uppercase', letterSpacing:1, margin:'0 0 12px' }}>Account Info</p>
        {[
          ['User ID', user.uid?.slice(0,16) + '...'],
          ['Account Created', user.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString('en-KE', { year:'numeric', month:'long', day:'numeric' }) : 'Unknown'],
          ['Last Sign In', user.metadata?.lastSignInTime ? new Date(user.metadata.lastSignInTime).toLocaleDateString('en-KE', { year:'numeric', month:'long', day:'numeric' }) : 'Unknown'],
          ['Plan', 'Free (Spark)'],
        ].map(([label, value]) => (
          <div key={label} style={{ display:'flex', justifyContent:'space-between', padding:'6px 0', borderBottom:'1px solid #f8fbf8' }}>
            <span style={{ fontSize:12, color:'#aac0aa' }}>{label}</span>
            <span style={{ fontSize:12, color:'#4a6a4a', fontWeight:500 }}>{value}</span>
          </div>
        ))}
      </div>

      {/* Sign out */}
      <button onClick={handleLogout} style={{
        width:'100%', padding:'13px', borderRadius:12, fontSize:14, fontWeight:600,
        background:'#fff', color:'#c0392b', border:'1px solid #fbc8c8',
        cursor:'pointer', transition:'all 0.2s',
        boxShadow:'0 2px 8px rgba(0,0,0,0.03)'
      }}
        onMouseEnter={e => e.currentTarget.style.background='#fef0f0'}
        onMouseLeave={e => e.currentTarget.style.background='#fff'}
      >
        Sign Out
      </button>
    </div>
  )
}