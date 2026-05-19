const MONTHS = ['','January','February','March','April','May','June','July','August','September','October','November','December']
const SEASON_EMOJI = { spring: '🌸', summer: '☀️', autumn: '🍂', winter: '❄️' }

export default function TripDetail({ trip: t, onClose, onEdit, onDelete }) {
  const stars = Array.from({ length: 5 }, (_, i) => (
    <span key={i} style={{ color: i < t.rating ? 'var(--gold)' : 'var(--sand3)', fontSize: 18 }}>★</span>
  ))

  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" style={{ maxWidth: 600 }} onClick={e => e.stopPropagation()}>
        {/* Colored header */}
        <div className={`season-${t.season || 'summer'}`} style={{ padding: '1.5rem', position: 'relative' }}>
          <button
            className="modal-close"
            onClick={onClose}
            style={{ position: 'absolute', top: '1rem', right: '1rem', color: 'rgba(255,255,255,0.7)' }}
          >×</button>
          <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 24, color: '#fff', fontWeight: 600, marginBottom: 8 }}>
            {t.destination}
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.9rem', fontSize: 13, color: 'rgba(255,255,255,0.65)' }}>
            <span>📅 {MONTHS[t.month]} {t.year}</span>
            <span>👤 {t.who}</span>
            {t.duration && <span>🌙 {t.duration}</span>}
            <span>{SEASON_EMOJI[t.season]}</span>
          </div>
          <div style={{ marginTop: 8 }}>{stars}</div>
        </div>

        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {(t.good_tags || []).length > 0 && (
            <Section title="✅ Best activities & highlights">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {t.good_tags.map(g => (
                  <span key={g} className="tag tag-good" style={{ fontSize: 12, padding: '0.25rem 0.6rem' }}>{g}</span>
                ))}
              </div>
            </Section>
          )}

          {(t.bad_tags || []).length > 0 && (
            <Section title="❌ Avoid / not recommended">
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {t.bad_tags.map(b => (
                  <span key={b} className="tag tag-bad" style={{ fontSize: 12, padding: '0.25rem 0.6rem' }}>{b}</span>
                ))}
              </div>
            </Section>
          )}

          {t.notes && (
            <Section title="📝 Notes & tips">
              <p style={{ fontSize: 14, color: 'var(--ink2)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>{t.notes}</p>
            </Section>
          )}

          {t.best_time && (
            <div style={{
              background: 'var(--sage-light)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.75rem 1rem',
              display: 'flex',
              gap: '0.6rem',
              alignItems: 'flex-start',
            }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>📅</span>
              <div>
                <div style={{ fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--sage)', marginBottom: 2 }}>
                  Best time to visit
                </div>
                <div style={{ fontSize: 14, color: 'var(--ink2)' }}>{t.best_time}</div>
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '0.5rem', paddingTop: '0.5rem' }}>
            <button className="btn btn-outline" onClick={() => onEdit(t)}>✏️ Edit</button>
            <button
              className="btn btn-danger"
              onClick={() => { if (confirm('Delete this trip?')) onDelete(t.id) }}
            >🗑 Delete</button>
          </div>
        </div>
      </div>
    </div>
  )
}

function Section({ title, children }) {
  return (
    <div>
      <div style={{
        fontSize: 11, fontWeight: 500, textTransform: 'uppercase',
        letterSpacing: '0.7px', color: 'var(--ink3)', marginBottom: 8
      }}>{title}</div>
      {children}
    </div>
  )
}
