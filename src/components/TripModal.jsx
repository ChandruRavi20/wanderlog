import { useState } from 'react'

const MONTHS = ['','January','February','March','April','May','June','July','August','September','October','November','December']

function TagInput({ tags, onChange, placeholder, type }) {
  const [input, setInput] = useState('')

  const addTag = (val) => {
    const v = val.trim().replace(/,$/, '')
    if (v && !tags.includes(v)) onChange([...tags, v])
    setInput('')
  }

  const removeTag = (i) => onChange(tags.filter((_, idx) => idx !== i))

  return (
    <div
      className="tag-input-wrap"
      onClick={e => e.currentTarget.querySelector('input').focus()}
    >
      {tags.map((tag, i) => (
        <span key={i} className={`tag tag-${type}`}>
          {tag}
          <button className="tag-x" onClick={() => removeTag(i)}>✕</button>
        </span>
      ))}
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => {
          if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addTag(input) }
          if (e.key === 'Backspace' && !input && tags.length) removeTag(tags.length - 1)
        }}
        onBlur={() => { if (input.trim()) addTag(input) }}
        placeholder={tags.length === 0 ? placeholder : ''}
      />
    </div>
  )
}

export default function TripModal({ trip, onSave, onClose }) {
  const now = new Date()
  const [form, setForm] = useState({
    destination: trip?.destination || '',
    who: trip?.who || '',
    rating: trip?.rating || 5,
    month: trip?.month || now.getMonth() + 1,
    year: trip?.year || now.getFullYear(),
    season: trip?.season || 'summer',
    duration: trip?.duration || '',
    good_tags: trip?.good_tags || [],
    bad_tags: trip?.bad_tags || [],
    notes: trip?.notes || '',
    best_time: trip?.best_time || '',
  })
  const [saving, setSaving] = useState(false)

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const handleSave = async () => {
    if (!form.destination.trim() || !form.who.trim()) {
      alert('Please fill in destination and your name.')
      return
    }
    setSaving(true)
    await onSave({ ...form, ...(trip?.id ? { id: trip.id } : {}) })
    setSaving(false)
  }

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <span className="modal-title">{trip ? 'Edit trip' : 'Add a trip'}</span>
          <button className="modal-close" onClick={onClose}>×</button>
        </div>

        <div className="form-body">
          <div className="form-row">
            <div className="form-field full">
              <label>Destination *</label>
              <input
                type="text"
                value={form.destination}
                onChange={e => set('destination', e.target.value)}
                placeholder="e.g. Lisbon, Portugal"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Who went? *</label>
              <input
                type="text"
                value={form.who}
                onChange={e => set('who', e.target.value)}
                placeholder="Your name"
              />
            </div>
            <div className="form-field">
              <label>Rating</label>
              <select value={form.rating} onChange={e => set('rating', parseInt(e.target.value))}>
                <option value={5}>★★★★★ Loved it</option>
                <option value={4}>★★★★ Great</option>
                <option value={3}>★★★ Good</option>
                <option value={2}>★★ Mixed</option>
                <option value={1}>★ Not great</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Month visited</label>
              <select value={form.month} onChange={e => set('month', parseInt(e.target.value))}>
                {MONTHS.slice(1).map((m, i) => (
                  <option key={i+1} value={i+1}>{m}</option>
                ))}
              </select>
            </div>
            <div className="form-field">
              <label>Year</label>
              <input
                type="number"
                value={form.year}
                onChange={e => set('year', parseInt(e.target.value))}
                placeholder="2024"
                min="1990"
                max="2030"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label>Season</label>
              <select value={form.season} onChange={e => set('season', e.target.value)}>
                <option value="spring">🌸 Spring</option>
                <option value="summer">☀️ Summer</option>
                <option value="autumn">🍂 Autumn</option>
                <option value="winter">❄️ Winter</option>
              </select>
            </div>
            <div className="form-field">
              <label>Duration</label>
              <input
                type="text"
                value={form.duration}
                onChange={e => set('duration', e.target.value)}
                placeholder="e.g. 5 nights"
              />
            </div>
          </div>

          <div className="form-field">
            <label>✅ Best activities & highlights</label>
            <TagInput
              tags={form.good_tags}
              onChange={v => set('good_tags', v)}
              placeholder="Type and press Enter… e.g. Hiking, Old Town"
              type="good"
            />
            <span className="form-hint">Press Enter or comma after each item</span>
          </div>

          <div className="form-field">
            <label>❌ Avoid / not recommended</label>
            <TagInput
              tags={form.bad_tags}
              onChange={v => set('bad_tags', v)}
              placeholder="Type and press Enter… e.g. Tourist traps"
              type="bad"
            />
          </div>

          <div className="form-field">
            <label>Notes & tips</label>
            <textarea
              value={form.notes}
              onChange={e => set('notes', e.target.value)}
              placeholder="Any insider tips, things to know, recommendations…"
            />
          </div>

          <div className="form-field">
            <label>📅 Best time to visit (your recommendation)</label>
            <input
              type="text"
              value={form.best_time}
              onChange={e => set('best_time', e.target.value)}
              placeholder="e.g. Sept–Nov, avoid July crowds"
            />
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-outline" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={handleSave} disabled={saving}>
            {saving ? 'Saving…' : (trip ? 'Update trip' : 'Add trip')}
          </button>
        </div>
      </div>
    </div>
  )
}
