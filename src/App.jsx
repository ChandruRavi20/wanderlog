import { useState, useEffect, useCallback } from 'react'
import { supabase } from './lib/supabase'
import TripGrid from './components/TripGrid'
import TripModal from './components/TripModal'
import TripDetail from './components/TripDetail'
import FilterBar from './components/FilterBar'
import Toast from './components/Toast'
import './App.css'

const MONTHS = ['','January','February','March','April','May','June','July','August','September','October','November','December']

export default function App() {
  const [trips, setTrips] = useState([])
  const [filtered, setFiltered] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Modal states
  const [showForm, setShowForm] = useState(false)
  const [editTrip, setEditTrip] = useState(null)
  const [detailTrip, setDetailTrip] = useState(null)

  // Filter state
  const [filters, setFilters] = useState({ search: '', season: '', month: '', who: '', rating: '' })

  // Toast
  const [toast, setToast] = useState(null)

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  // Load trips
  const loadTrips = useCallback(async () => {
    setLoading(true)
    setError(null)
    const { data, error } = await supabase
      .from('trips')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) {
      setError(error.message)
    } else {
      setTrips(data || [])
    }
    setLoading(false)
  }, [])

  useEffect(() => { loadTrips() }, [loadTrips])

  // Realtime subscription
  useEffect(() => {
    const channel = supabase
      .channel('trips-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'trips' }, () => {
        loadTrips()
      })
      .subscribe()
    return () => supabase.removeChannel(channel)
  }, [loadTrips])

  // Apply filters
  useEffect(() => {
    let result = [...trips]
    if (filters.season) result = result.filter(t => t.season === filters.season)
    if (filters.month) result = result.filter(t => t.month === parseInt(filters.month))
    if (filters.who) result = result.filter(t => t.who === filters.who)
    if (filters.rating) result = result.filter(t => t.rating >= parseInt(filters.rating))
    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(t => {
        const blob = [t.destination, t.who, t.notes, t.best_time,
          ...(t.good_tags || []), ...(t.bad_tags || [])].join(' ').toLowerCase()
        return blob.includes(q)
      })
    }
    setFiltered(result)
  }, [trips, filters])

  const handleSave = async (trip) => {
    if (trip.id) {
      const { error } = await supabase.from('trips').update(trip).eq('id', trip.id)
      if (error) { showToast('Error saving: ' + error.message); return }
      showToast('Trip updated! ✈️')
    } else {
      const { error } = await supabase.from('trips').insert([trip])
      if (error) { showToast('Error saving: ' + error.message); return }
      showToast('Trip added! 🌍')
    }
    setShowForm(false)
    setEditTrip(null)
  }

  const handleDelete = async (id) => {
    const { error } = await supabase.from('trips').delete().eq('id', id)
    if (error) { showToast('Error deleting'); return }
    setDetailTrip(null)
    showToast('Trip deleted')
  }

  const travelers = [...new Set(trips.map(t => t.who))].sort()
  const countries = new Set(trips.map(t => t.destination.split(',').slice(-1)[0].trim())).size
  const avgRating = trips.length ? (trips.reduce((s, t) => s + (t.rating || 0), 0) / trips.length).toFixed(1) : null

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <div className="logo-icon">✦</div>
          <div className="logo-text">Wander<span>log</span></div>
        </div>
        <div className="header-stats">
          <span>{trips.length} trips</span>
          <span>{countries} countries</span>
          {avgRating && <span>{avgRating}★ avg</span>}
        </div>
        <button className="btn btn-primary" onClick={() => { setEditTrip(null); setShowForm(true) }}>
          + Add trip
        </button>
      </header>

      <main className="main">
        {error && (
          <div className="error-banner">
            <strong>Database not connected.</strong> Follow the setup instructions in README.md to connect Supabase.
            <br /><small>{error}</small>
          </div>
        )}

        <FilterBar
          filters={filters}
          onChange={setFilters}
          travelers={travelers}
          showing={filtered.length}
          total={trips.length}
        />

        <TripGrid
          trips={filtered}
          loading={loading}
          onOpen={setDetailTrip}
          onEdit={(t) => { setEditTrip(t); setShowForm(true) }}
          onDelete={handleDelete}
        />
      </main>

      {showForm && (
        <TripModal
          trip={editTrip}
          onSave={handleSave}
          onClose={() => { setShowForm(false); setEditTrip(null) }}
        />
      )}

      {detailTrip && (
        <TripDetail
          trip={detailTrip}
          onClose={() => setDetailTrip(null)}
          onEdit={(t) => { setDetailTrip(null); setEditTrip(t); setShowForm(true) }}
          onDelete={handleDelete}
        />
      )}

      {toast && <Toast message={toast} />}
    </div>
  )
}
