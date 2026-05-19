const MONTHS = ['','January','February','March','April','May','June','July','August','September','October','November','December']

export default function FilterBar({ filters, onChange, travelers, showing, total }) {
  const set = (key, val) => onChange(f => ({ ...f, [key]: val }))
  const hasFilter = Object.values(filters).some(v => v)

  return (
    <div style={{
      background: 'var(--sand2)',
      border: '1px solid var(--sand3)',
      borderRadius: 'var(--radius)',
      padding: '0.85rem 1.1rem',
      marginBottom: '1.25rem',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '0.6rem',
      alignItems: 'center',
    }}>
      <input
        type="text"
        placeholder="🔍  Search destination, activity…"
        value={filters.search}
        onChange={e => set('search', e.target.value)}
        style={{
          fontSize: 13, padding: '0.4rem 0.65rem',
          border: '1px solid var(--sand3)', borderRadius: 'var(--radius-sm)',
          background: '#fff', color: 'var(--ink)', minWidth: 200,
        }}
      />

      <FilterSelect
        value={filters.season}
        onChange={v => set('season', v)}
        options={[
          { value: '', label: 'All seasons' },
          { value: 'spring', label: '🌸 Spring' },
          { value: 'summer', label: '☀️ Summer' },
          { value: 'autumn', label: '🍂 Autumn' },
          { value: 'winter', label: '❄️ Winter' },
        ]}
      />

      <FilterSelect
        value={filters.month}
        onChange={v => set('month', v)}
        options={[
          { value: '', label: 'Any month' },
          ...MONTHS.slice(1).map((m, i) => ({ value: String(i + 1), label: m }))
        ]}
      />

      <FilterSelect
        value={filters.who}
        onChange={v => set('who', v)}
        options={[
          { value: '', label: 'Anyone' },
          ...travelers.map(t => ({ value: t, label: t }))
        ]}
      />

      <FilterSelect
        value={filters.rating}
        onChange={v => set('rating', v)}
        options={[
          { value: '', label: 'Any rating' },
          { value: '5', label: '★★★★★ only' },
          { value: '4', label: '★★★★ and up' },
          { value: '3', label: '★★★ and up' },
        ]}
      />

      {hasFilter && (
        <button
          onClick={() => onChange({ search: '', season: '', month: '', who: '', rating: '' })}
          style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--terra)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
        >
          Clear
        </button>
      )}

      {hasFilter && showing !== total && (
        <span style={{ fontSize: 12, color: 'var(--ink3)' }}>
          {showing} of {total} trips
        </span>
      )}
    </div>
  )
}

function FilterSelect({ value, onChange, options }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      style={{
        fontSize: 13, padding: '0.4rem 0.65rem',
        border: '1px solid var(--sand3)', borderRadius: 'var(--radius-sm)',
        background: '#fff', color: 'var(--ink)', cursor: 'pointer',
      }}
    >
      {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  )
}
