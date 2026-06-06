import { useEffect, useState } from 'react'
import { getDailyForecast } from '../api/weather'

const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

export default function AlertsScreen({ farms }) {
  const [forecasts, setForecasts] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!farms.length) return
    const fetchAll = async () => {
      const results = {}
      await Promise.all(farms.map(async farm => {
        try {
          const data = await getDailyForecast(farm.lat, farm.lon)
          results[farm.id] = data.daily
        } catch { results[farm.id] = null }
      }))
      setForecasts(results)
      setLoading(false)
    }
    fetchAll()
  }, [farms])

  // Build alerts list
  const alerts = farms.flatMap(farm => {
    const daily = forecasts[farm.id]
    if (!daily) return []
    return (daily.time || []).map((dateStr, i) => {
      const rainMm = daily.precipitation_sum?.[i] || 0
      const prob = daily.precipitation_probability_max?.[i] || 0
      const date = new Date(dateStr)
      const isToday = i === 0
      if (rainMm < farm.threshold) return null
      const severity = rainMm >= farm.threshold * 2 ? 'high'
        : rainMm >= farm.threshold * 1.3 ? 'medium' : 'low'
      return { farm, dateStr, rainMm, prob, date, isToday, severity, i }
    }).filter(Boolean)
  })

  const severityConfig = {
    high:   { bg:'#fef0f0', border:'#fbc8c8', badge:'#fde8e8', badgeText:'#c0392b', label:'High Risk',   icon:'🚨' },
    medium: { bg:'#fef9f0', border:'#fde4b0', badge:'#fef3d8', badgeText:'#a06010', label:'Medium Risk', icon:'⚠️' },
    low:    { bg:'#f0f9f4', border:'#b8e0c8', badge:'#e0f5ea', badgeText:'#1a7a4a', label:'Low Risk',    icon:'🌧' },
  }

  return (
    <div style={{ padding:'28px 32px', maxWidth:900, fontFamily:'-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif' }}>

      {/* Header */}
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:24, fontWeight:800, color:'#1a3a1a', margin:0, letterSpacing:-0.5 }}>Active Alerts</h1>
        <p style={{ color:'#7a9a7a', fontSize:13, marginTop:4 }}>
          Rain threshold alerts across all your farms
        </p>
      </div>

      {/* Summary cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:28 }}>
        {[
          ['🚨', 'High Risk', alerts.filter(a=>a.severity==='high').length, '#fef0f0', '#c0392b'],
          ['⚠️', 'Medium Risk', alerts.filter(a=>a.severity==='medium').length, '#fef9f0', '#a06010'],
          ['✅', 'All Clear Days', farms.length * 7 - alerts.length, '#f0f9f4', '#1a7a4a'],
        ].map(([icon, label, count, bg, color]) => (
          <div key={label} style={{ background:'#fff', border:'1px solid #e8f0e8', borderRadius:14, padding:'18px 20px', boxShadow:'0 2px 8px rgba(0,0,0,0.03)' }}>
            <p style={{ fontSize:11, color:'#aac0aa', fontWeight:700, textTransform:'uppercase', letterSpacing:1, margin:'0 0 8px' }}>{icon} {label}</p>
            <p style={{ fontSize:32, fontWeight:800, color, margin:0 }}>{count}</p>
          </div>
        ))}
      </div>

      {loading ? (
        <div style={{ background:'#fff', borderRadius:16, padding:'2.5rem', display:'flex', alignItems:'center', gap:12, color:'#7a9a7a', border:'1px solid #e8f0e8' }}>
          <div style={{ width:20, height:20, border:'2px solid #dde8dd', borderTopColor:'#2d9e5f', borderRadius:'50%', animation:'spin 0.8s linear infinite' }} />
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          Analyzing forecast data...
        </div>
      ) : alerts.length === 0 ? (
        <div style={{ background:'#fff', border:'1px solid #e8f0e8', borderRadius:16, padding:'4rem', textAlign:'center', boxShadow:'0 2px 8px rgba(0,0,0,0.03)' }}>
          <div style={{ fontSize:56, marginBottom:16 }}>✅</div>
          <p style={{ fontWeight:700, color:'#1a3a1a', fontSize:18, margin:'0 0 8px' }}>All farms are in the clear</p>
          <p style={{ color:'#7a9a7a', fontSize:14, margin:0 }}>No farms are forecast to exceed their rain thresholds this week</p>
        </div>
      ) : (
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          {alerts.map((a, idx) => {
            const cfg = severityConfig[a.severity]
            return (
              <div key={idx} style={{
                background: cfg.bg, border:`1px solid ${cfg.border}`,
                borderRadius:14, padding:'18px 20px',
                display:'flex', alignItems:'flex-start', gap:16,
                boxShadow:'0 2px 8px rgba(0,0,0,0.03)'
              }}>
                <div style={{ fontSize:28, lineHeight:1, flexShrink:0 }}>{cfg.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:6, flexWrap:'wrap', gap:8 }}>
                    <p style={{ fontWeight:700, fontSize:15, color:'#1a3a1a', margin:0 }}>{a.farm.name}</p>
                    <span style={{ background:cfg.badge, color:cfg.badgeText, fontSize:11, fontWeight:700, padding:'3px 12px', borderRadius:20 }}>
                      {cfg.label}
                    </span>
                  </div>
                  <p style={{ fontSize:13, color:'#4a6a4a', margin:'0 0 10px' }}>
                    <strong>{a.isToday ? 'Today' : DAYS[a.date.getDay()]}, {a.date.toLocaleDateString('en-KE', { month:'short', day:'numeric' })}</strong>
                    {' '}— Expected <strong style={{ color: cfg.badgeText }}>{a.rainMm.toFixed(1)}mm</strong> rainfall
                    · {a.prob}% probability
                    · Your threshold: <strong>{a.farm.threshold}mm</strong>
                  </p>
                  <div style={{ background:'rgba(0,0,0,0.06)', borderRadius:8, height:6, width:'100%', overflow:'hidden' }}>
                    <div style={{
                      height:6, borderRadius:8,
                      width:`${Math.min((a.rainMm / (a.farm.threshold * 2)) * 100, 100)}%`,
                      background: a.severity==='high' ? '#e74c3c' : a.severity==='medium' ? '#e8a020' : '#2d9e5f',
                      transition:'width 0.6s ease'
                    }} />
                  </div>
                  <p style={{ fontSize:11, color:'#7a9a7a', margin:'6px 0 0' }}>
                    📍 {a.farm.location} · {a.farm.crop} · Alert threshold: {a.farm.threshold}mm
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Notification settings */}
      <div style={{ marginTop:24, background:'#fff', border:'1px solid #e8f0e8', borderRadius:16, padding:'20px 24px', boxShadow:'0 2px 8px rgba(0,0,0,0.03)' }}>
        <p style={{ fontSize:14, fontWeight:700, color:'#1a3a1a', margin:'0 0 16px' }}>🔔 Notification Preferences</p>
        <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
          {[
            ['Browser push notifications', 'Get instant alerts in your browser'],
            ['Email alerts', 'Receive alerts via email'],
            ['Daily weather summary', 'Morning digest of all farms'],
          ].map(([title, sub], i, arr) => (
            <div key={title} style={{
              display:'flex', justifyContent:'space-between', alignItems:'center',
              padding:'12px 0',
              borderBottom: i < arr.length-1 ? '1px solid #f0f5f0' : 'none'
            }}>
              <div>
                <p style={{ fontSize:13, fontWeight:600, color:'#1a3a1a', margin:'0 0 2px' }}>{title}</p>
                <p style={{ fontSize:12, color:'#aac0aa', margin:0 }}>{sub}</p>
              </div>
              <Toggle />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function Toggle() {
  const [on, setOn] = useState(true)
  return (
    <div onClick={() => setOn(!on)} style={{
      width:44, height:24, borderRadius:12, cursor:'pointer',
      background: on ? '#2d9e5f' : '#dde8dd',
      position:'relative', transition:'background 0.2s', flexShrink:0
    }}>
      <div style={{
        position:'absolute', top:3, width:18, height:18, borderRadius:'50%',
        background:'#fff', transition:'left 0.2s',
        left: on ? 23 : 3,
        boxShadow:'0 1px 4px rgba(0,0,0,0.2)'
      }} />
    </div>
  )
}