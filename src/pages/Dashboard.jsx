import { useEffect, useState } from 'react'
import { getCurrentWeather, getDailyForecast, getWeatherIcon, getWeatherLabel } from '../api/weather'

const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']

export default function Dashboard({ farms }) {
  const [weatherData, setWeatherData] = useState({})
  const [loading, setLoading] = useState(true)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    if (!farms.length) return
    setLoading(true)
    const fetchAll = async () => {
      const results = {}
      await Promise.all(farms.map(async farm => {
        try {
          const [cur, daily] = await Promise.all([
            getCurrentWeather(farm.lat, farm.lon),
            getDailyForecast(farm.lat, farm.lon)
          ])
          results[farm.id] = { cur, daily }
        } catch { results[farm.id] = null }
      }))
      setWeatherData(results)
      setLoading(false)
    }
    fetchAll()
    if (farms[0] && !selected) setSelected(farms[0].id)
  }, [farms])

  const activeFarm = farms.find(f => f.id === selected) || farms[0]
  const activeData = weatherData[activeFarm?.id]
  const cur = activeData?.cur?.current
  const daily = activeData?.daily?.daily

  const rainAlert = daily && activeFarm
    ? daily.precipitation_sum?.some(mm => mm >= activeFarm.threshold)
    : false

  const avgTemp = Object.values(weatherData)
    .map(d => d?.cur?.current?.temperature_2m).filter(v => v !== undefined)
  const avgTempVal = avgTemp.length ? Math.round(avgTemp.reduce((a,b)=>a+b,0)/avgTemp.length) : null
  const totalRain = daily?.precipitation_sum?.reduce((a,b)=>a+b,0)

  if (!farms.length) return (
    <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'80vh', gap:16 }}>
      <div style={{ fontSize:64 }}>🌱</div>
      <p style={{ color:'#1a3a1a', fontWeight:700, fontSize:20 }}>No farms yet</p>
      <p style={{ color:'#7a9a7a', fontSize:14 }}>Go to My Farms to add your first farm</p>
    </div>
  )

  return (
    <div style={{ padding:'28px 32px', maxWidth:920 }}>

      {/* Header */}
      <div style={{ marginBottom:24 }}>
        <h1 style={{ fontSize:24, fontWeight:800, color:'#1a3a1a', margin:0, letterSpacing:-0.5 }}>Weather Dashboard</h1>
        <p style={{ color:'#7a9a7a', fontSize:13, marginTop:4 }}>
          {loading ? 'Fetching live data...' : 'Live data · Updated just now'}
        </p>
      </div>

      {/* Stat cards */}
      <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14, marginBottom:28 }}>
        <StatCard
          label="Active Farms"
          value={farms.length}
          sub={farms.map(f => f.location.split(',')[0]).join(' · ')}
        />
        <StatCard
          label="Current Temp"
          value={loading ? '--' : avgTempVal !== null ? `${avgTempVal}°C` : '--'}
          badge={{ text:'Within range', color:'#1a7a4a', bg:'#eaf5ee' }}
        />
        <StatCard
          label="Rain Forecast"
          value={loading || totalRain == null ? '--' : `${totalRain.toFixed(1)}mm`}
          badge={rainAlert
            ? { text:'Check threshold', color:'#a06010', bg:'#fef3e2' }
            : { text:'All clear', color:'#1a7a4a', bg:'#eaf5ee' }
          }
        />
      </div>

      {/* Farm tabs */}
      <div style={{ display:'flex', gap:8, marginBottom:20, flexWrap:'wrap' }}>
        {farms.map(farm => (
          <button key={farm.id} onClick={() => setSelected(farm.id)} style={{
            padding:'9px 20px', borderRadius:30, fontSize:13, fontWeight:600,
            border: selected===farm.id ? 'none' : '1px solid #dde8dd',
            background: selected===farm.id ? '#1a3a1a' : '#fff',
            color: selected===farm.id ? '#fff' : '#4a6a4a',
            cursor:'pointer', transition:'all 0.2s',
            boxShadow: selected===farm.id ? '0 4px 12px rgba(26,58,26,0.2)' : 'none'
          }}>
            {farm.name}
          </button>
        ))}
      </div>

      {/* Weather hero card */}
      {loading ? (
        <div style={{ background:'#fff', borderRadius:16, padding:'2.5rem', display:'flex', alignItems:'center', gap:12, color:'#7a9a7a', border:'1px solid #e8f0e8' }}>
          <div style={{ width:20, height:20, border:'2px solid #dde8dd', borderTopColor:'#2d9e5f', borderRadius:'50%', animation:'spin 0.8s linear infinite' }} />
          <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
          Loading live weather data...
        </div>
      ) : activeFarm && (
        <div style={{ background:'#fff', border:'1px solid #e8f0e8', borderRadius:16, padding:'24px', marginBottom:16, boxShadow:'0 2px 12px rgba(0,0,0,0.04)' }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:20 }}>
            <div>
              <p style={{ fontWeight:700, fontSize:16, color:'#1a3a1a', margin:'0 0 4px' }}>{activeFarm.name}</p>
              <p style={{ fontSize:13, color:'#7a9a7a', margin:0 }}>
                📍 {activeFarm.location} · {activeFarm.crop} · {activeFarm.area} acres
              </p>
            </div>
            <span style={{
              background: rainAlert ? '#fef3e2' : '#eaf5ee',
              color: rainAlert ? '#a06010' : '#1a7a4a',
              fontSize:12, fontWeight:600, padding:'5px 14px', borderRadius:20
            }}>
              {rainAlert ? '⚠️ Rain alert' : '✓ All clear'}
            </span>
          </div>

          <div style={{ display:'flex', alignItems:'center', gap:16, marginBottom:24 }}>
            <span style={{ fontSize:64 }}>{cur ? getWeatherIcon(cur.weather_code) : '⛅'}</span>
            <div>
              <p style={{ fontSize:60, fontWeight:800, color:'#1a3a1a', margin:0, lineHeight:1 }}>
                {cur ? `${Math.round(cur.temperature_2m)}°` : '--°'}
              </p>
              <p style={{ fontSize:16, color:'#7a9a7a', margin:'4px 0 0' }}>
                {cur ? getWeatherLabel(cur.weather_code) : 'Loading...'}
              </p>
            </div>
          </div>

          <div style={{ height:1, background:'#f0f5f0', margin:'0 0 20px' }} />

          <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:8 }}>
            {[
              ['🌊','HUMIDITY', cur ? `${Math.round(cur.relative_humidity_2m)}%` : '--', false],
              ['💨','WIND', cur ? `${Math.round(cur.wind_speed_10m)} km/h` : '--', false],
              ['🌧','PRECIP', cur ? `${cur.precipitation}mm` : '--', false],
              ['🎯','ALERT AT', `${activeFarm.threshold}mm`, true],
            ].map(([icon, label, val, accent]) => (
              <div key={label} style={{ background:'#f8fbf8', borderRadius:10, padding:'12px 14px' }}>
                <p style={{ fontSize:11, color:'#aac0aa', fontWeight:600, letterSpacing:0.8, margin:'0 0 6px' }}>{icon} {label}</p>
                <p style={{ fontSize:20, fontWeight:700, color: accent ? '#d07010' : '#1a3a1a', margin:0 }}>{val}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 7-day forecast */}
      {!loading && daily && (
        <div style={{ background:'#fff', border:'1px solid #e8f0e8', borderRadius:16, padding:'20px 24px', boxShadow:'0 2px 12px rgba(0,0,0,0.04)' }}>
          <p style={{ fontSize:11, color:'#aac0aa', fontWeight:700, textTransform:'uppercase', letterSpacing:1.2, margin:'0 0 16px' }}>
            7-Day Forecast
          </p>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:6 }}>
            {daily.time?.map((dateStr, i) => {
              const date = new Date(dateStr)
              const rainMm = daily.precipitation_sum?.[i] || 0
              const prob = daily.precipitation_probability_max?.[i] || 0
              const overThreshold = activeFarm && rainMm >= activeFarm.threshold
              const isToday = i === 0
              return (
                <div key={dateStr} style={{
                  textAlign:'center', borderRadius:12, padding:'12px 6px',
                  background: isToday ? '#f0f9f4' : '#fafcfa',
                  border: isToday ? '1px solid #c0e0cc' : '1px solid #f0f5f0',
                }}>
                  <p style={{ fontSize:11, color: isToday ? '#1a6b3c' : '#aac0aa', fontWeight: isToday ? 700 : 500, margin:'0 0 6px' }}>
                    {isToday ? 'Today' : DAYS[date.getDay()]}
                  </p>
                  <div style={{ fontSize:24, margin:'0 0 6px' }}>
                    {prob > 60 ? '🌧' : prob > 30 ? '⛅' : '☀️'}
                  </div>
                  <p style={{ fontSize:14, color:'#1a3a1a', fontWeight:700, margin:'0 0 2px' }}>
                    {Math.round(daily.temperature_2m_max?.[i] || 0)}°
                  </p>
                  <p style={{ fontSize:11, color:'#aac0aa', margin:'0 0 8px' }}>
                    {Math.round(daily.temperature_2m_min?.[i] || 0)}°
                  </p>
                  <div style={{ background:'#edf3ed', borderRadius:4, height:3, margin:'0 0 4px' }}>
                    <div style={{ height:3, borderRadius:4, width:`${Math.min(prob,100)}%`, background: overThreshold ? '#e8a020' : '#2d9e5f', transition:'width 0.5s' }} />
                  </div>
                  <p style={{ fontSize:10, color: overThreshold ? '#a06010' : '#aac0aa', margin:0, fontWeight: overThreshold ? 600 : 400 }}>
                    {rainMm.toFixed(1)}mm
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

function StatCard({ label, value, sub, badge }) {
  return (
    <div style={{ background:'#fff', border:'1px solid #e8f0e8', borderRadius:14, padding:'18px 20px', boxShadow:'0 2px 8px rgba(0,0,0,0.03)' }}>
      <p style={{ fontSize:11, color:'#aac0aa', fontWeight:700, textTransform:'uppercase', letterSpacing:1, margin:'0 0 8px' }}>{label}</p>
      <p style={{ fontSize:30, fontWeight:800, color:'#1a3a1a', margin:'0 0 8px', letterSpacing:-1 }}>{value}</p>
      {sub && <p style={{ fontSize:12, color:'#7a9a7a', margin:0 }}>{sub}</p>}
      {badge && (
        <span style={{ background:badge.bg, color:badge.color, fontSize:11, fontWeight:600, padding:'3px 10px', borderRadius:20, display:'inline-block' }}>
          {badge.text}
        </span>
      )}
    </div>
  )
}