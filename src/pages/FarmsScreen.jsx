import { useState } from 'react'
import { T, card, badge } from './theme'

const inputStyle = {
  width: '100%',
  background: '#fff',
  border: `1px solid ${T.border}`,
  borderRadius: T.radius,
  padding: '9px 11px',
  color: T.text,
  fontSize: 13,
  outline: 'none',
  boxSizing: 'border-box',
  transition: 'border-color 0.15s',
}

const FIELDS = [
  ['Farm Name',           'name',      'text',   'e.g. Rift Valley Plot'],
  ['Location',            'location',  'text',   'e.g. Nakuru, Kenya'],
  ['Crop',                'crop',      'text',   'e.g. Maize'],
  ['Area (acres)',        'area',      'number', 'e.g. 5'],
  ['Latitude',            'lat',       'number', 'e.g. -0.30'],
  ['Longitude',           'lon',       'number', 'e.g. 36.06'],
  ['Rain Alert (mm)',     'threshold', 'number', 'e.g. 20'],
]

export default function FarmsScreen({ farms, addFarm, removeFarm }) {
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', location: '', crop: '', area: '', threshold: 20, lat: '', lon: '' })
  const [saving, setSaving] = useState(false)
  const [focused, setFocused] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(null)

  const update = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const handleAdd = async () => {
    if (!form.name || !form.location || !form.lat || !form.lon) return
    setSaving(true)
    await addFarm({
      ...form,
      threshold: Number(form.threshold),
      lat: Number(form.lat),
      lon: Number(form.lon),
      area: Number(form.area),
    })
    setForm({ name: '', location: '', crop: '', area: '', threshold: 20, lat: '', lon: '' })
    setShowForm(false)
    setSaving(false)
  }

  const handleRemove = async (id) => {
    await removeFarm(id)
    setConfirmDelete(null)
  }

  return (
    <div style={{ padding: '1.5rem 1rem', maxWidth: 900, margin: '0 auto' }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: 20, fontWeight: 700, color: T.text, letterSpacing: '-0.2px' }}>My Farms</h2>
          <p style={{ fontSize: 13, color: T.muted, marginTop: 3 }}>{farms.length} registered</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          style={{
            background: showForm ? T.bg : T.brand,
            color: showForm ? T.muted : '#fff',
            border: `1px solid ${showForm ? T.border : T.brand}`,
            fontWeight: 500, fontSize: 13, padding: '8px 16px',
            borderRadius: T.radius, transition: 'all 0.15s',
          }}
        >
          {showForm ? '✕ Cancel' : '+ Add Farm'}
        </button>
      </div>

      {/* Add farm form */}
      {showForm && (
        <div style={{ ...card, marginBottom: '1.25rem', borderColor: T.brandLight }}>
          <p style={{ fontSize: 13, fontWeight: 600, color: T.text, marginBottom: '1rem' }}>New Farm</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12 }}>
            {FIELDS.map(([label, key, type, placeholder]) => (
              <div key={key}>
                <label style={{ display: 'block', fontSize: 11, fontWeight: 500, color: T.muted, marginBottom: 4, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                  {label}
                </label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={e => update(key, e.target.value)}
                  placeholder={placeholder}
                  onFocus={() => setFocused(key)}
                  onBlur={() => setFocused('')}
                  style={{
                    ...inputStyle,
                    borderColor: focused === key ? T.brand : T.border,
                    boxShadow: focused === key ? `0 0 0 3px ${T.brandLight}` : 'none',
                  }}
                />
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: '1.25rem' }}>
            <button
              onClick={handleAdd}
              disabled={saving || !form.name || !form.location || !form.lat || !form.lon}
              style={{
                background: T.brand, color: '#fff', fontWeight: 500, fontSize: 13,
                padding: '9px 20px', borderRadius: T.radius, border: 'none',
                opacity: (saving || !form.name) ? 0.6 : 1,
              }}
            >
              {saving ? 'Saving...' : 'Save Farm'}
            </button>
            <button
              onClick={() => setShowForm(false)}
              style={{ background: T.bg, color: T.muted, fontSize: 13, padding: '9px 16px', borderRadius: T.radius, border: `1px solid ${T.border}` }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Farm list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {farms.map(farm => (
          <div key={farm.id} style={card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <p style={{ fontWeight: 600, fontSize: 15, color: T.text }}>{farm.name}</p>
                <p style={{ fontSize: 12, color: T.muted, marginTop: 3 }}>📍 {farm.location} · {farm.crop}</p>
              </div>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                {confirmDelete === farm.id ? (
                  <>
                    <span style={{ fontSize: 12, color: T.muted, marginRight: 4 }}>Remove?</span>
                    <button
                      onClick={() => handleRemove(farm.id)}
                      style={{ background: T.dangerBg, color: T.danger, border: `1px solid ${T.dangerBorder}`, borderRadius: 6, padding: '4px 10px', fontSize: 12, fontWeight: 500 }}
                    >Yes</button>
                    <button
                      onClick={() => setConfirmDelete(null)}
                      style={{ background: T.bg, color: T.muted, border: `1px solid ${T.border}`, borderRadius: 6, padding: '4px 10px', fontSize: 12 }}
                    >No</button>
                  </>
                ) : (
                  <button
                    onClick={() => setConfirmDelete(farm.id)}
                    style={{ background: 'transparent', border: 'none', color: T.hint, fontSize: 18, lineHeight: 1, padding: '2px 6px', borderRadius: 4 }}
                    title="Remove farm"
                  >×</button>
                )}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginTop: '1rem' }}>
              {[['Area', `${farm.area} ac`], ['Alert at', `${farm.threshold}mm`], ['Coords', `${farm.lat}, ${farm.lon}`]].map(([k, v]) => (
                <div key={k} style={{ background: T.bg, borderRadius: T.radius, padding: '8px 10px' }}>
                  <p style={{ fontSize: 10, color: T.hint, textTransform: 'uppercase', letterSpacing: '0.04em' }}>{k}</p>
                  <p style={{ fontSize: 13, fontWeight: 500, color: T.text, marginTop: 2 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {farms.length === 0 && !showForm && (
          <div style={{ ...card, textAlign: 'center', padding: '3rem', color: T.muted }}>
            <div style={{ fontSize: 36, marginBottom: 12 }}>🌾</div>
            <p style={{ fontWeight: 500, fontSize: 14, color: T.text }}>No farms yet</p>
            <p style={{ fontSize: 13, marginTop: 4 }}>Click "Add Farm" to register your first farm</p>
          </div>
        )}
      </div>
    </div>
  )
}