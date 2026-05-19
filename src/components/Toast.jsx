export default function Toast({ message }) {
  return (
    <div style={{
      position: 'fixed',
      bottom: '1.5rem',
      right: '1.5rem',
      background: 'var(--ink)',
      color: '#fff',
      padding: '0.7rem 1.2rem',
      borderRadius: 'var(--radius-sm)',
      fontSize: 14,
      zIndex: 999,
      animation: 'slideUp 0.2s ease',
      boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
    }}>
      {message}
    </div>
  )
}
