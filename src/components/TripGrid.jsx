const MONTHS = ['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
const SEASON_EMOJI = { spring: '🌸', summer: '☀️', autumn: '🍂', winter: '❄️' }

export default function TripGrid({ trips, loading, onOpen, onEdit, onDelete }) {
  if (loading) {
    return (
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: '1.1rem' }}>
        {[1,2,3].map(i => <SkeletonCard key={i} />)}
      </div>
    )
  }

  if (!trips.length) {
    return (
      <div style={{ textAlign: 'center', padding: '5rem 2rem', color: 'var(--ink3)' }}>
        <div style={{ fontSize: 48, marginBottom: '1rem', opacity: 0.3 }}>🗺️</div>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: 'var(--ink2)', marginBottom: 6 }}>
          No trips yet
        </div>
        <div style={{ fontSize: 14 }}>Add your first adventure using the button above!</div>
      </div>
    )
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(290px,1fr))', gap: '1.1rem' }}>
      {trips.map(t => (
        <TripCard key={t.id} trip={t} onOpen={onOpen} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}

function TripCard({ trip: t, onOpen, onEdit, onDelete }) {
  const stars = '★'.repeat(t.rating || 0) + '☆'.repeat(5 - (t.rating || 0))
  const good = (t.good_tags || []).slice(0, 3)
  const bad = (t.bad_tags || []).slice(0, 2)

  return (
    <div
      onClick={() => onOpen(t)}
      style={{
        background: '#fff',
        border: '1px solid var(--sand3)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        cursor: 'pointer',
        transition: 'transform 0.15s, box-shadow 0.15s',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(0,0,0,0.1)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
    >
      {/* Header */}
      <div className={`season-${t.season || 'summer'}`} style={{ padding: '1rem 1.2rem' }}>
        <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: '#fff', fontWeight: 600, marginBottom: 4 }}>
          {t.destination}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <span className={`season-dot dot-${t.season || 'summer'}`} />
            {SEASON_EMOJI[t.season]} {MONTHS[t.month]} {t.year}
          </span>
          <span style={{ color: 'var(--gold)', letterSpacing: -1 }}>{stars}</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding: '0.9rem 1.2rem', flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
        {(good.length > 0 || bad.length > 0) && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {good.map(g => (
              <span key={g} className="tag tag-good">✓ {g}</span>
            ))}
            {bad.map(b => (
              <span key={b} className="tag tag-bad">✗ {b}</span>
            ))}
          </div>
        )}
        {t.notes && (
          <div style={{
            fontSize: 13, color: 'var(--ink2)', lineHeight: 1.55,
            display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden'
          }}>
            {t.notes}
          </div>
        )}
        {t.best_time && (
          <div style={{ fontSize: 12, color: 'var(--sage)', display: 'flex', alignItems: 'center', gap: 4 }}>
            📅 {t.best_time}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        padding: '0.6rem 1.2rem',
        borderTop: '1px solid var(--sand3)',
        background: 'var(--sand)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 12, color: 'var(--ink3)' }}>👤 {t.who}</span>
        <div style={{ display: 'flex', gap: 4 }} onClick={e => e.stopPropagation()}>
          <button className="btn btn-ghost" onClick={() => onEdit(t)} style={{ fontSize: 12, padding: '0.25rem 0.5rem' }}>✏️</button>
          <button className="btn btn-danger" onClick={() => { if (confirm('Delete this trip?')) onDelete(t.id) }}>🗑</button>
        </div>
      </div>
    </div>
  )
}

function SkeletonCard() {
  return (
    <div style={{
      background: '#fff', border: '1px solid var(--sand3)',
      borderRadius: 'var(--radius)', overflow: 'hidden',
    }}>
      <div style={{ background: 'var(--sand2)', height: 72 }} />
      <div style={{ padding: '0.9rem 1.2rem', display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ background: 'var(--sand2)', height: 12, borderRadius: 6, width: '60%' }} />
        <div style={{ background: 'var(--sand2)', height: 12, borderRadius: 6, width: '80%' }} />
        <div style={{ background: 'var(--sand2)', height: 12, borderRadius: 6, width: '40%' }} />
      </div>
    </div>
  )
}
