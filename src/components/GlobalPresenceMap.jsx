'use client'

import { useEffect, useRef, useState, useMemo } from 'react'
import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { MapContainer, TileLayer, Marker, Popup, Polyline, GeoJSON, useMap } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

// All countries where Eurocert has presence (HQ + global operations)
const locations = [
  { name: 'India', desc: 'Headquarters — Panchkula, Haryana, India', position: [30.7, 76.8], isHQ: true },
  { name: 'Australia', desc: 'Eurocert activities', position: [-25.3, 133.8] },
  { name: 'Bahrain', desc: 'Eurocert activities', position: [26.1, 50.6] },
  { name: 'Bangladesh', desc: 'Eurocert activities', position: [23.7, 90.4] },
  { name: 'Bulgaria', desc: 'Eurocert activities', position: [42.7, 25.5] },
  { name: 'Canada', desc: 'Eurocert activities', position: [56.1, -106.3] },
  { name: 'Egypt', desc: 'Eurocert activities', position: [26.8, 30.8] },
  { name: 'France', desc: 'Eurocert activities', position: [46.2, 2.2] },
  { name: 'Gabon', desc: 'Eurocert activities', position: [-0.8, 11.6] },
  { name: 'Georgia', desc: 'Eurocert activities', position: [42.3, 43.4] },
  { name: 'Greece', desc: 'Parent — Eurocert SA (est. 1998)', position: [39.1, 21.8] },
  { name: 'Iran', desc: 'Eurocert activities', position: [32.4, 53.7] },
  { name: 'Italy', desc: 'Eurocert activities', position: [41.9, 12.6] },
  { name: 'Japan', desc: 'Eurocert activities', position: [36.2, 138.3] },
  { name: 'Jordan', desc: 'Eurocert activities', position: [31.0, 36.2] },
  { name: 'Kingdom of Saudi Arabia', desc: 'Eurocert activities', position: [24.0, 45.0] },
  { name: 'Libya', desc: 'Eurocert activities', position: [27.0, 17.0] },
  { name: 'Malaysia', desc: 'Eurocert activities', position: [4.2, 102.0] },
  { name: 'Nepal', desc: 'Eurocert activities', position: [28.4, 84.1] },
  { name: 'Netherlands', desc: 'Eurocert activities', position: [52.1, 5.3] },
  { name: 'Nigeria', desc: 'Eurocert activities', position: [9.1, 8.7] },
  { name: 'Pakistan', desc: 'Eurocert activities', position: [30.4, 69.3] },
  { name: 'Philippines', desc: 'Eurocert activities', position: [12.9, 121.8] },
  { name: 'Republic of Cyprus', desc: 'Eurocert activities', position: [35.1, 33.4] },
  { name: 'Republic of Ghana', desc: 'Eurocert activities', position: [7.9, -1.0] },
  { name: 'Republic of Indonesia', desc: 'Eurocert activities', position: [-0.8, 113.9] },
  { name: 'Republic of Iraq', desc: 'Eurocert activities', position: [33.0, 44.0] },
  { name: 'Republic of Korea (South Korea)', desc: 'Eurocert activities', position: [35.9, 127.8] },
  { name: 'Republic of Kuwait', desc: 'Eurocert activities', position: [29.3, 47.5] },
  { name: 'Republic of Maldives', desc: 'Eurocert activities', position: [3.2, 73.2] },
  { name: 'Republic of South Africa', desc: 'Eurocert activities', position: [-30.6, 22.9] },
  { name: 'Romania', desc: 'Eurocert activities', position: [46.0, 25.0] },
  { name: 'Rwanda', desc: 'Eurocert activities', position: [-2.0, 29.9] },
  { name: 'Singapore', desc: 'Eurocert activities', position: [1.35, 103.8] },
  { name: 'Sri Lanka', desc: 'Eurocert activities', position: [7.9, 80.8] },
  { name: 'State of Qatar', desc: 'Eurocert activities', position: [25.3, 51.5] },
  { name: 'Sultanate of Oman', desc: 'Eurocert activities', position: [21.5, 55.9] },
  { name: 'Taiwan', desc: 'Eurocert activities', position: [23.5, 121.0] },
  { name: 'Tanzania', desc: 'Eurocert activities', position: [-6.4, 34.9] },
  { name: 'Thailand', desc: 'Eurocert activities', position: [15.9, 100.9] },
  { name: 'Turkey', desc: 'Eurocert activities', position: [39.0, 35.0] },
  { name: 'Vietnam', desc: 'Eurocert activities', position: [14.1, 108.3] },
  { name: 'United Arab Emirates (UAE)', desc: 'Eurocert activities', position: [24.0, 54.0] },
  { name: 'United Kingdom', desc: 'Eurocert activities', position: [54.0, -2.5] },
  { name: 'United States of America', desc: 'Eurocert activities', position: [38.0, -97.0] },
  // From specific registrations / FSSC list
  { name: 'Kazakhstan', desc: 'Eurocert activities', position: [48.0, 68.0] },
  { name: 'Russian Federation', desc: 'Eurocert activities', position: [61.5, 105.3] },
  { name: 'Uzbekistan', desc: 'Eurocert activities', position: [41.3, 64.4] },
  { name: 'Yemen', desc: 'Eurocert activities', position: [15.6, 48.5] },
]

const hq = locations[0].position
const otherLocations = locations.filter(l => !l.isHQ)

// Names used in Natural Earth GeoJSON (ADMIN field) for our countries
const COUNTRY_GEO_NAMES = new Set([
  'India', 'Australia', 'Bahrain', 'Bangladesh', 'Bulgaria', 'Canada', 'Egypt', 'France', 'Gabon', 'Georgia',
  'Greece', 'Iran', 'Italy', 'Japan', 'Jordan', 'Saudi Arabia', 'Libya', 'Malaysia', 'Nepal', 'Netherlands',
  'Nigeria', 'Pakistan', 'Philippines', 'Cyprus', 'Ghana', 'Indonesia', 'Iraq', 'South Korea', 'Kuwait', 'Maldives',
  'South Africa', 'Romania', 'Rwanda', 'Singapore', 'Sri Lanka', 'Qatar', 'Oman', 'Taiwan', 'Tanzania', 'Thailand',
  'Turkey', 'Vietnam', 'United Arab Emirates', 'United Kingdom', 'United States of America', 'Kazakhstan', 'Russia',
  'Uzbekistan', 'Yemen',
])
const GEOJSON_URL = 'https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson'

function createIcon(isHQ, isSmall = false) {
  const size = isHQ ? 20 : isSmall ? 8 : 12
  const color = isHQ ? '#3b82f6' : '#d4a843'
  const pulseSize = isHQ ? 40 : 0
  return L.divIcon({
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2 - 4],
    html: `
      <div style="position:relative;width:${size}px;height:${size}px;">
        ${isHQ ? `<div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:${pulseSize}px;height:${pulseSize}px;border-radius:50%;background:${color};opacity:0.15;animation:mapPulse 2s ease-out infinite;"></div>
        <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:${pulseSize * 0.7}px;height:${pulseSize * 0.7}px;border-radius:50%;background:${color};opacity:0.1;animation:mapPulse 2s ease-out infinite 0.5s;"></div>` : ''}
        <div style="width:${size}px;height:${size}px;border-radius:50%;background:${color};border:2px solid white;box-shadow:0 2px 6px rgba(0,0,0,0.3),0 0 12px ${color}40;position:relative;z-index:10;"></div>
      </div>
    `,
  })
}

function createLabelIcon(name, isHQ) {
  const color = isHQ ? '#93c5fd' : '#f5e6b3'
  const fontWeight = isHQ ? '700' : '600'
  return L.divIcon({
    className: 'country-label',
    iconSize: [120, 24],
    iconAnchor: [0, 12],
    html: `
      <span style="
        font-size:10px;
        font-weight:${fontWeight};
        color:${color};
        text-shadow:0 0 8px rgba(0,0,0,0.9),0 1px 2px rgba(0,0,0,0.8);
        white-space:nowrap;
        letter-spacing:0.02em;
      ">${escapeHtml(name)}</span>
    `,
  })
}

function escapeHtml(text) {
  const div = document.createElement('div')
  div.textContent = text
  return div.innerHTML
}

// Great-circle arc: connects two points along the Earth's curvature (geodesic)
function getCurvedPoints(start, end, numPoints = 80) {
  const toRad = (deg) => (deg * Math.PI) / 180
  const toDeg = (rad) => (rad * 180) / Math.PI
  const lat1 = toRad(start[0])
  const lng1 = toRad(start[1])
  const lat2 = toRad(end[0])
  const lng2 = toRad(end[1])
  const x1 = Math.cos(lat1) * Math.cos(lng1)
  const y1 = Math.cos(lat1) * Math.sin(lng1)
  const z1 = Math.sin(lat1)
  const x2 = Math.cos(lat2) * Math.cos(lng2)
  const y2 = Math.cos(lat2) * Math.sin(lng2)
  const z2 = Math.sin(lat2)
  const points = []
  for (let i = 0; i <= numPoints; i++) {
    const t = i / numPoints
    const dot = x1 * x2 + y1 * y2 + z1 * z2
    const omega = Math.acos(Math.max(-1, Math.min(1, dot)))
    if (omega < 1e-6) {
      points.push([start[0], start[1]])
      continue
    }
    const sinOmega = Math.sin(omega)
    const a = Math.sin((1 - t) * omega) / sinOmega
    const b = Math.sin(t * omega) / sinOmega
    const x = a * x1 + b * x2
    const y = a * y1 + b * y2
    const z = a * z1 + b * z2
    const lat = toDeg(Math.asin(z))
    let lng = toDeg(Math.atan2(y, x))
    points.push([lat, lng])
  }
  // Keep longitude continuous for Leaflet (avoid date-line wrap)
  for (let i = 1; i < points.length; i++) {
    let lng = points[i][1]
    const prev = points[i - 1][1]
    const d = lng - prev
    if (d > 180) lng -= 360
    if (d < -180) lng += 360
    points[i][1] = lng
  }
  return points
}

function AnimatedLines({ otherList = otherLocations }) {
  const map = useMap()
  const animRef = useRef(null)
  const markersRef = useRef([])

  useEffect(() => {
    const curves = otherList.map(loc => getCurvedPoints(hq, loc.position))
    // Animate dots on a subset of curves (every 4th) for clarity and performance
    const step = Math.max(1, Math.floor(curves.length / 14))
    const curveIndices = curves.map((_, i) => i).filter((_, i) => i % step === 0).slice(0, 14)
    const curvesToAnimate = curveIndices.map(i => curves[i])

    markersRef.current.forEach(m => m.remove())
    markersRef.current = []

    const dotMarkers = curvesToAnimate.map(() => {
      const marker = L.circleMarker([0, 0], {
        radius: 3,
        fillColor: '#d4a843',
        fillOpacity: 0.95,
        color: 'white',
        weight: 1,
      }).addTo(map)
      return marker
    })
    markersRef.current = dotMarkers

    let frame = 0
    function animate() {
      frame++
      dotMarkers.forEach((marker, i) => {
        const curve = curvesToAnimate[i]
        const speed = 100 + i * 12
        const idx = Math.floor((frame / speed) * curve.length) % curve.length
        marker.setLatLng(curve[idx])
      })
      animRef.current = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      cancelAnimationFrame(animRef.current)
      dotMarkers.forEach(m => m.remove())
    }
  }, [map, otherList])

  return null
}

function FlyTo({ position, zoom = 5 }) {
  const map = useMap()
  useEffect(() => {
    if (position && map) map.flyTo(position, zoom, { duration: 1.2 })
  }, [map, position, zoom])
  return null
}

export default function GlobalPresenceMap() {
  const [loaded, setLoaded] = useState(false)
  const [countriesGeo, setCountriesGeo] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [flyToPosition, setFlyToPosition] = useState(null)
  const searchInputRef = useRef(null)

  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return locations
    return locations.filter((loc) => loc.name.toLowerCase().includes(q))
  }, [searchQuery])

  const filteredOtherLocations = useMemo(() => {
    if (filteredLocations === locations) return otherLocations
    return filteredLocations.filter((l) => !l.isHQ)
  }, [filteredLocations])

  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    setLoaded(true)
  }, [])

  useEffect(() => {
    if (!searchParams?.get) return
    const mapSearch = searchParams.get('mapSearch')
    if (mapSearch && mapSearch.trim()) {
      setSearchQuery(mapSearch.trim())
      setFlyToPosition(null)
      const el = document.getElementById('global-presence-map')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      const next = new URLSearchParams(searchParams.toString())
      next.delete('mapSearch')
      const qs = next.toString()
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    }
  }, [searchParams, router, pathname])

  useEffect(() => {
    let cancelled = false
    fetch(GEOJSON_URL)
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return
        const filtered = {
          ...data,
          features: (data.features || []).filter(
            (f) => f.properties && COUNTRY_GEO_NAMES.has(f.properties.ADMIN)
          ),
        }
        setCountriesGeo(filtered)
      })
      .catch(() => setCountriesGeo(null))
    return () => { cancelled = true }
  }, [])

  return (
    <section id="global-presence-map" className="py-16 lg:py-24 bg-[#030a16] relative overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(212,168,67,0.08)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(212,168,67,0.06)_0%,transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(0,0,0,0.2)_100%)]" />
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-eurogold-400/30 bg-eurogold-400/5 mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-eurogold-400 animate-pulse" />
            <span className="heading-font text-[10px] text-eurogold-400 tracking-[0.35em] uppercase font-bold">Worldwide Operations</span>
          </div>
          <h2 className="heading-font text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight mb-3">
            Global <span className="bg-clip-text text-transparent bg-linear-to-r from-eurogold-400 to-eurogold-300">Presence</span>
          </h2>
          <div className="w-16 h-0.5 bg-linear-to-r from-transparent via-eurogold-400/60 to-transparent mx-auto mb-5" />
          <p className="text-white/60 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            While based in India, Eurocert operates internationally through the Eurocert Group, supporting clients across industries worldwide.
          </p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-5 py-2.5">
            <i className="fas fa-globe-americas text-eurogold-400 text-sm" />
            <span className="text-white/90 text-sm font-semibold">{locations.length} countries</span>
            <span className="text-white/40 text-xs">and growing</span>
          </div>
        </div>

        {/* Map */}
        <div className="relative rounded-3xl overflow-hidden" style={{ height: '540px' }}>
          <div className="absolute inset-0 rounded-3xl border border-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.05)_inset] pointer-events-none" />
          <div className="absolute -inset-px rounded-3xl bg-linear-to-b from-eurogold-400/20 via-eurogold-400/5 to-transparent opacity-60 pointer-events-none" style={{ zIndex: 1 }} />
          <div className="absolute inset-0 rounded-3xl shadow-[0_25px_80px_-20px_rgba(0,0,0,0.5),0_0_80px_-20px_rgba(212,168,67,0.15)] pointer-events-none" style={{ zIndex: 0 }} />

          {/* Search bar */}
          <div className="absolute top-4 left-4 right-4 z-10 px-2 sm:px-0">
            <div className="relative max-w-md mx-auto">
              <div className="flex items-center gap-2 rounded-xl bg-[#0a0f1a]/95 border border-white/10 shadow-lg backdrop-blur-sm overflow-hidden">
                <i className="fas fa-search text-white/40 pl-4 text-sm" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setFlyToPosition(null)}
                  placeholder="Search country..."
                  className="flex-1 bg-transparent py-3 pr-4 text-white text-sm placeholder-white/40 outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => { setSearchQuery(''); searchInputRef.current?.focus(); }}
                    className="pr-3 text-white/40 hover:text-white transition-colors"
                    aria-label="Clear search"
                  >
                    <i className="fas fa-times text-xs" />
                  </button>
                )}
              </div>
              {searchQuery.trim() && (
                <div className="absolute top-full left-0 right-0 mt-1 rounded-xl bg-[#0a0f1a]/98 border border-white/10 shadow-xl max-h-60 overflow-y-auto z-20">
                  {filteredLocations.length === 0 ? (
                    <div className="py-4 px-4 text-white/50 text-sm">No country found</div>
                  ) : (
                    <ul className="py-2">
                      {filteredLocations.map((loc, i) => (
                        <li key={i}>
                          <button
                            type="button"
                            onClick={() => {
                              setFlyToPosition(loc.position)
                              setSearchQuery(loc.name)
                            }}
                            className="w-full text-left py-2.5 px-4 text-sm text-white/90 hover:bg-white/10 flex items-center gap-2 transition-colors"
                          >
                            {loc.isHQ && <i className="fas fa-star text-eurogold-400 text-xs" />}
                            <span className={loc.isHQ ? 'text-eurogold-400 font-semibold' : ''}>{loc.name}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}
            </div>
          </div>

          <style>{`
            @keyframes mapPulse {
              0% { transform: translate(-50%,-50%) scale(0.5); opacity: 0.3; }
              100% { transform: translate(-50%,-50%) scale(1.5); opacity: 0; }
            }
            .leaflet-container { font-family: system-ui, sans-serif; background: #0a0f1a !important; }
            .custom-popup .leaflet-popup-content-wrapper {
              background: linear-gradient(145deg, #0a1222 0%, #030a16 100%);
              color: white;
              border-radius: 14px;
              box-shadow: 0 20px 50px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,168,67,0.15);
              border: 1px solid rgba(212,168,67,0.25);
              padding: 0;
            }
            .custom-popup .leaflet-popup-content {
              margin: 14px 18px;
              font-size: 13px;
              line-height: 1.4;
            }
            .custom-popup .leaflet-popup-tip {
              background: #0a1222;
              border: 1px solid rgba(212,168,67,0.25);
            }
            .custom-popup .popup-name {
              font-weight: 800;
              font-size: 14px;
              text-transform: uppercase;
              letter-spacing: 0.1em;
              color: #d4a843;
              margin-bottom: 4px;
            }
            .custom-popup .popup-desc {
              color: rgba(255,255,255,0.6);
              font-size: 12px;
            }
            .custom-popup .popup-hq {
              display: inline-block;
              background: rgba(59,130,246,0.15);
              color: #60a5fa;
              font-size: 9px;
              font-weight: 700;
              text-transform: uppercase;
              letter-spacing: 0.15em;
              padding: 3px 8px;
              border-radius: 6px;
              border: 1px solid rgba(59,130,246,0.2);
              margin-top: 6px;
            }
            .leaflet-control-zoom a {
              background: white !important;
              color: #1e293b !important;
              border: 1px solid #e2e8f0 !important;
              border-radius: 12px !important;
              width: 36px !important;
              height: 36px !important;
              line-height: 36px !important;
              font-size: 18px !important;
              box-shadow: 0 2px 8px rgba(0,0,0,0.08) !important;
            }
            .leaflet-control-zoom {
              border: none !important;
              border-radius: 14px !important;
              overflow: hidden;
              box-shadow: none !important;
            }
            .leaflet-control-zoom a + a {
              margin-top: 4px !important;
            }
            .country-label { background: none !important; border: none !important; }
            .country-label .leaflet-marker-icon { background: none !important; border: none !important; }
          `}</style>

          {loaded && (
            <MapContainer
              center={[32, 55]}
              zoom={3}
              minZoom={2}
              maxZoom={18}
              scrollWheelZoom={true}
              zoomControl={true}
              className="rounded-3xl z-2 relative"
              style={{ height: '100%', width: '100%' }}
            >
              {/* Dark theme tiles to match section */}
              <TileLayer
                attribution='&copy; <a href="https://carto.com/">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png"
              />

              {/* Highlighted country boundaries (Eurocert presence) */}
              {countriesGeo && (
                <GeoJSON
                  key="countries"
                  data={countriesGeo}
                  style={{
                    fillColor: '#d4a843',
                    fillOpacity: 0.15,
                    color: '#d4a843',
                    weight: 1.8,
                    opacity: 0.85,
                  }}
                  onEachFeature={() => {}}
                />
              )}

              <FlyTo position={flyToPosition} zoom={5} />

              {/* Great-circle arcs: HQ to every country (filtered when searching) */}
              {filteredOtherLocations.map((loc, i) => (
                <Polyline
                  key={`curve-${i}`}
                  positions={getCurvedPoints(hq, loc.position)}
                  pathOptions={{
                    color: '#d4a843',
                    weight: 1.4,
                    opacity: 0.45,
                    lineCap: 'round',
                    lineJoin: 'round',
                  }}
                />
              ))}

              {/* Animated dots traveling along lines */}
              <AnimatedLines otherList={filteredOtherLocations} />

              {/* Location markers (dots) */}
              {filteredLocations.map((loc, i) => (
                <Marker key={`marker-${i}`} position={loc.position} icon={createIcon(loc.isHQ, !loc.isHQ)}>
                  <Popup className="custom-popup" closeButton={false}>
                    <div className="popup-name">{loc.name}</div>
                    <div className="popup-desc">{loc.desc}</div>
                    {loc.isHQ && <div className="popup-hq">Headquarters</div>}
                  </Popup>
                </Marker>
              ))}

              {/* Country name labels (slightly offset so they don't cover the dot) */}
              {filteredLocations.map((loc, i) => {
                const [lat, lng] = loc.position
                const labelPos = [lat, lng + 0.85]
                return (
                  <Marker
                    key={`label-${i}`}
                    position={labelPos}
                    icon={createLabelIcon(loc.name, loc.isHQ)}
                    zIndexOffset={100}
                    interactive={false}
                  />
                )
              })}
            </MapContainer>
          )}
        </div>

        {/* Countries list below map */}
        <div className="mt-10 relative">
          <div className="absolute inset-0 rounded-3xl bg-linear-to-b from-white/2 to-transparent border border-white/10 pointer-events-none" />
          <div className="relative rounded-3xl bg-white/3 border border-white/10 p-8 sm:p-10 backdrop-blur-sm">
            {searchQuery.trim() && (
              <p className="text-center text-white/60 text-sm mb-4">
                Showing {filteredLocations.length} of {locations.length} countries
              </p>
            )}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {filteredLocations.map((loc, i) => (
                <span
                  key={i}
                  className={`
                    inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300
                    ${loc.isHQ
                      ? 'bg-eurogold-400/20 text-eurogold-400 border border-eurogold-400/40 shadow-[0_0_20px_rgba(212,168,67,0.15)]'
                      : 'bg-white/5 text-white/80 border border-white/10 hover:border-eurogold-400/30 hover:bg-white/10 hover:text-white/90'
                    }
                  `}
                >
                  {loc.isHQ && <i className="fas fa-star text-[10px] text-eurogold-400" />}
                  {loc.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
