import React, { useState, useMemo, useEffect, useRef } from 'react';
import { CAMPUS_LOCATIONS, COLLEGE_LOCATION_CONFIG } from '../data/mockData';
import { CampusLocation } from '../types';
import {
  MapPin,
  Search,
  Clock,
  Navigation,
  X,
  Phone,
  Layers,
  Sparkles,
  Info,
  Check,
  Compass,
  LocateFixed,
  Maximize2,
  Train,
  Plane,
  Building2,
  Map as MapIcon,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { BackButton } from '../components/common/BackButton';

export const CampusMapPage: React.FC = () => {
  const { addToast } = useApp();
  const [mapMode, setMapMode] = useState<'google' | 'geo' | 'architectural'>('google');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeLocation, setActiveLocation] = useState<CampusLocation | null>(CAMPUS_LOCATIONS[0]);
  const [detailsModalLocation, setDetailsModalLocation] = useState<CampusLocation | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  const categories = ['All', 'Academic', 'Food', 'Medical', 'Offices', 'Services'];

  const filteredLocations = useMemo(() => {
    return CAMPUS_LOCATIONS.filter(loc => {
      const matchesCategory = selectedCategory === 'All' || loc.category === selectedCategory;
      const matchesQuery =
        !searchQuery ||
        loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        loc.block.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (loc.address && loc.address.toLowerCase().includes(searchQuery.toLowerCase())) ||
        loc.services.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  // Leaflet map container reference
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersLayerRef = useRef<L.LayerGroup | null>(null);
  const userMarkerRef = useRef<L.Marker | null>(null);

  // Initialize Leaflet Map when geo mode is active
  useEffect(() => {
    if (mapMode !== 'geo' || !mapContainerRef.current) return;

    if (!leafletMapRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [COLLEGE_LOCATION_CONFIG.latitude, COLLEGE_LOCATION_CONFIG.longitude],
        zoom: COLLEGE_LOCATION_CONFIG.mapZoom,
        zoomControl: false,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      }).addTo(map);

      // Add zoom control at top-right
      L.control.zoom({ position: 'topright' }).addTo(map);

      // Layer group for pins
      const markersLayer = L.layerGroup().addTo(map);
      markersLayerRef.current = markersLayer;
      leafletMapRef.current = map;
    }

    return () => {
      // Keep map instance alive across rerenders within the same mode
    };
  }, [mapMode]);

  // Clean up Leaflet on unmount or when leaving geo mode
  useEffect(() => {
    return () => {
      if (leafletMapRef.current) {
        leafletMapRef.current.remove();
        leafletMapRef.current = null;
      }
    };
  }, []);

  // Update Leaflet pins whenever filtered locations or activeLocation change
  useEffect(() => {
    if (mapMode !== 'geo' || !leafletMapRef.current || !markersLayerRef.current) return;

    markersLayerRef.current.clearLayers();

    filteredLocations.forEach(loc => {
      if (!loc.lat || !loc.lng) return;

      const isSelected = activeLocation?.id === loc.id;

      // Color mapping by category
      let pinColor = '#4f46e5'; // indigo
      if (loc.category === 'Food') pinColor = '#f59e0b'; // amber
      if (loc.category === 'Medical') pinColor = '#10b981'; // emerald
      if (loc.category === 'Offices') pinColor = '#2563eb'; // blue
      if (loc.category === 'Services') pinColor = '#8b5cf6'; // violet

      const customIcon = L.divIcon({
        className: 'custom-campus-pin',
        html: `
          <div style="
            background-color: ${isSelected ? '#1e1b4b' : pinColor};
            color: #ffffff;
            width: ${isSelected ? '36px' : '28px'};
            height: ${isSelected ? '36px' : '28px'};
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            border: 3px solid ${isSelected ? '#818cf8' : '#ffffff'};
            box-shadow: 0 4px 12px rgba(0,0,0,0.35);
            font-size: 14px;
            cursor: pointer;
            transition: all 0.2s ease;
          ">
            <svg width="${isSelected ? '18' : '14'}" height="${isSelected ? '18' : '14'}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
              <circle cx="12" cy="10" r="3"></circle>
            </svg>
          </div>
        `,
        iconSize: isSelected ? [36, 36] : [28, 28],
        iconAnchor: isSelected ? [18, 36] : [14, 28],
        popupAnchor: [0, isSelected ? -38 : -30],
      });

      const marker = L.marker([loc.lat, loc.lng], { icon: customIcon }).addTo(markersLayerRef.current!);

      marker.on('click', () => {
        setActiveLocation(loc);
      });

      marker.bindPopup(`
        <div style="font-family: inherit; font-size: 12px; color: #0f172a; min-width: 180px;">
          <div style="font-weight: 800; font-size: 13px; margin-bottom: 2px;">${loc.name}</div>
          <div style="color: #64748b; font-size: 11px; margin-bottom: 4px;">${loc.block} · ${loc.floor}</div>
          <div style="font-size: 11px; color: #475569; margin-bottom: 6px;">${loc.popularFor}</div>
          <div style="font-size: 10px; font-weight: 700; color: #4f46e5; text-transform: uppercase;">Open: ${loc.openingHours}</div>
        </div>
      `);
    });
  }, [filteredLocations, activeLocation, mapMode]);

  // Center Leaflet map when activeLocation changes
  useEffect(() => {
    if (mapMode === 'geo' && leafletMapRef.current && activeLocation?.lat && activeLocation?.lng) {
      leafletMapRef.current.panTo([activeLocation.lat, activeLocation.lng], {
        animate: true,
        duration: 0.5,
      });
    }
  }, [activeLocation, mapMode]);

  const handleSimulateDirections = (loc: CampusLocation) => {
    addToast({
      type: 'info',
      title: `Path calculated to ${loc.name}`,
      message: `Head towards ${loc.block}, ${loc.floor}. Walking distance ~180 meters (~3 mins).`,
    });
  };

  const handleRecenterCampus = () => {
    if (leafletMapRef.current) {
      leafletMapRef.current.flyTo(
        [COLLEGE_LOCATION_CONFIG.latitude, COLLEGE_LOCATION_CONFIG.longitude],
        COLLEGE_LOCATION_CONFIG.mapZoom,
        { duration: 0.8 }
      );
      addToast({
        type: 'info',
        title: 'Centered on JIS University Campus',
        message: `${COLLEGE_LOCATION_CONFIG.name}, 81 Nilgunj Road, Agarpara`,
      });
    }
  };

  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      addToast({
        type: 'error',
        title: 'Geolocation not supported',
        message: 'Your browser does not support GPS geolocation.',
      });
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      pos => {
        setIsLocating(false);
        const { latitude, longitude } = pos.coords;
        setUserLocation({ lat: latitude, lng: longitude });

        if (leafletMapRef.current) {
          leafletMapRef.current.flyTo([latitude, longitude], 17, { duration: 1 });

          if (userMarkerRef.current) {
            userMarkerRef.current.setLatLng([latitude, longitude]);
          } else {
            const userIcon = L.divIcon({
              className: 'user-location-pin',
              html: `
                <div style="
                  background-color: #0284c7;
                  color: #ffffff;
                  width: 24px;
                  height: 24px;
                  border-radius: 50%;
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  border: 3px solid #ffffff;
                  box-shadow: 0 0 0 6px rgba(2, 132, 199, 0.3);
                "></div>
              `,
              iconSize: [24, 24],
              iconAnchor: [12, 12],
            });
            userMarkerRef.current = L.marker([latitude, longitude], { icon: userIcon })
              .addTo(leafletMapRef.current)
              .bindPopup('<b>You are here</b><br>Live GPS Location')
              .openPopup();
          }
        }

        addToast({
          type: 'success',
          title: 'Location acquired',
          message: 'Showing your current position on the map.',
        });
      },
      err => {
        setIsLocating(false);
        addToast({
          type: 'warning',
          title: 'Location permission needed',
          message: 'Defaulting to college campus center at 81 Nilgunj Road, Agarpara.',
        });
        handleRecenterCampus();
      },
      { timeout: 8000 }
    );
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Universal Back Navigation */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Campus Map" />

      {/* 1. Header & Regional Context Badge */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-900/50 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300 mb-2">
            <Compass className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>JIS University · 81, Nilgunj Road, Agarpara, Kolkata 700109</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            JIS University Campus Map & Navigator
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real Google Maps navigation and interactive directory for academic blocks, AI labs, pharmacy faculty, canteen, and hostels.
          </p>
        </div>

        {/* Action Buttons: Open in Google Maps & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
          <a
            href={COLLEGE_LOCATION_CONFIG.googleMapsUrl || 'https://maps.app.goo.gl/DvSjugSxvfYGaGAo6'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-md transition-all cursor-pointer"
          >
            <MapPin className="w-4 h-4 text-white" />
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search building, block or lab..."
              className="w-full pl-9 pr-8 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-2xs"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* 2. Map View Selector & Transport Quick Chips */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900/80 p-3 rounded-2xl border border-slate-200 dark:border-slate-800">
        {/* Toggle between Google Maps, Leaflet GPS Pins, and Grounds Plan */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl">
          <button
            onClick={() => setMapMode('google')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mapMode === 'google'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5" />
            <span>Official Google Map (Agarpara)</span>
          </button>

          <button
            onClick={() => setMapMode('geo')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mapMode === 'geo'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>Interactive GPS & Pins</span>
          </button>

          <button
            onClick={() => setMapMode('architectural')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              mapMode === 'architectural'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Campus Grounds Plan</span>
          </button>
        </div>

        {/* Transport Accessibility Chips for Agarpara Campus */}
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200/60 dark:border-slate-700/60">
            <Train className="w-3 h-3 text-emerald-500" />
            <span>Rail: Agarpara Stn (1.2 km)</span>
          </span>
          <span className="flex items-center gap-1 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200/60 dark:border-slate-700/60">
            <Building2 className="w-3 h-3 text-blue-500" />
            <span>Metro: Baranagar / Dakshineswar (6 km)</span>
          </span>
          <span className="hidden sm:flex items-center gap-1 bg-slate-50 dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200/60 dark:border-slate-700/60">
            <Plane className="w-3 h-3 text-purple-500" />
            <span>Airport: CCU (11 km)</span>
          </span>
        </div>
      </div>

      {/* 3. Category Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 4. Interactive Map Container */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xl bg-slate-900 min-h-[460px] sm:min-h-[520px] w-full group">
        {/* VIEW 0: OFFICIAL GOOGLE MAPS (JIS UNIVERSITY AGARPARA) */}
        {mapMode === 'google' && (
          <div className="w-full h-[460px] sm:h-[520px] relative z-0 bg-slate-950">
            <iframe
              src={COLLEGE_LOCATION_CONFIG.googleMapsEmbedUrl || 'https://maps.google.com/maps?q=22.6759713,88.3783425&hl=en&z=17&output=embed'}
              title="JIS University Google Maps Location"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Top Overlay Banner with Official Google Maps Details */}
            <div className="absolute top-3 left-3 z-10 bg-slate-900/90 backdrop-blur-md border border-white/10 px-3.5 py-2.5 rounded-2xl text-xs text-white flex items-center gap-2.5 shadow-xl max-w-[85%] sm:max-w-md">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="font-bold truncate text-[11px] sm:text-xs">JIS University (Official Google Map)</p>
                  <span className="text-[9px] px-1.5 py-0.5 bg-emerald-500/20 text-emerald-300 rounded-md border border-emerald-500/30 font-bold uppercase tracking-wider">
                    Verified
                  </span>
                </div>
                <p className="text-[10px] text-slate-300 truncate">81, Nilgunj Road, Agarpara, Kolkata-700109</p>
              </div>
            </div>

            {/* Direct Open in Google Maps Button */}
            <div className="absolute top-3 right-3 z-10 flex items-center gap-2">
              <a
                href={COLLEGE_LOCATION_CONFIG.googleMapsUrl || 'https://maps.app.goo.gl/DvSjugSxvfYGaGAo6'}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-lg flex items-center gap-1.5 transition-all cursor-pointer"
              >
                <span>Open in Google Maps App</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* VIEW 1: LIVE GEOGRAPHICAL MAP (LEAFLET / OPENSTREETMAP WITH CAMPUS PINS) */}
        {mapMode === 'geo' && (
          <div className="w-full h-[460px] sm:h-[520px] relative z-0">
            <div ref={mapContainerRef} className="w-full h-full z-0" />

            {/* Top Overlay Banner with Agarpara Campus Address */}
            <div className="absolute top-3 left-3 z-10 bg-slate-900/85 backdrop-blur-md border border-white/10 px-3.5 py-2 rounded-xl text-xs text-white flex items-center gap-2 shadow-lg max-w-[85%] sm:max-w-md">
              <MapPin className="w-4 h-4 text-indigo-400 shrink-0" />
              <div className="min-w-0">
                <p className="font-bold truncate text-[11px] sm:text-xs">{COLLEGE_LOCATION_CONFIG.name}</p>
                <p className="text-[10px] text-slate-300 truncate">{COLLEGE_LOCATION_CONFIG.fullAddress}</p>
              </div>
            </div>

            {/* Floating Action Controls on Geographical Map */}
            <div className="absolute top-3 right-12 z-10 flex items-center gap-2">
              <button
                onClick={handleLocateMe}
                disabled={isLocating}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold shadow-md border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
                title="Locate my position on campus"
              >
                <LocateFixed className={`w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 ${isLocating ? 'animate-spin' : ''}`} />
                <span className="hidden sm:inline">{isLocating ? 'Locating...' : 'Locate Me'}</span>
              </button>

              <button
                onClick={handleRecenterCampus}
                className="p-2 rounded-xl bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold shadow-md border border-slate-200 dark:border-slate-700 transition-all cursor-pointer"
                title="Recenter to Agarpara Campus"
              >
                <RotateCcw className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
              </button>
            </div>
          </div>
        )}

        {/* VIEW 2: ARCHITECTURAL GROUNDS PLAN */}
        {mapMode === 'architectural' && (
          <div className="relative w-full h-[460px] sm:h-[520px] select-none">
            <img
              src="/src/assets/images/campus_map_overview_1793604341972.jpg"
              alt="JIS University Campus Grounds Overview"
              className="w-full h-full object-cover opacity-90 transition-opacity"
              referrerPolicy="no-referrer"
            />

            <div className="absolute top-3 left-3 z-20 bg-slate-900/80 backdrop-blur-md border border-white/10 px-3 py-1.5 rounded-xl text-[11px] text-white flex items-center gap-2 pointer-events-none shadow-md">
              <Layers className="w-3.5 h-3.5 text-indigo-400" />
              <span>Campus Grounds Plan ({filteredLocations.length} locations)</span>
            </div>

            {/* Interactive Location Markers Overlay */}
            {filteredLocations.map(loc => {
              const isSelected = activeLocation?.id === loc.id;
              return (
                <button
                  key={loc.id}
                  onClick={() => setActiveLocation(loc)}
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 p-1.5 rounded-full transition-all cursor-pointer group/pin ${
                    isSelected
                      ? 'scale-125 ring-4 ring-indigo-400/80 bg-indigo-600 text-white shadow-xl'
                      : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:scale-110 shadow-md border border-slate-200 dark:border-slate-700'
                  }`}
                  title={`${loc.name} (${loc.block})`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 hidden group-hover/pin:block whitespace-nowrap px-2 py-1 bg-slate-900 text-white text-[10px] rounded-md shadow-lg pointer-events-none font-sans font-medium">
                    {loc.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Floating Active Location Card on Map */}
        {activeLocation && (
          <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-20 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md p-4 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 space-y-2 animate-in fade-in slide-in-from-bottom-2 duration-200">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                  {activeLocation.category} · {activeLocation.code}
                </span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-tight mt-0.5">
                  {activeLocation.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {activeLocation.block} · {activeLocation.floor}
                </p>
              </div>
              <button
                onClick={() => setActiveLocation(null)}
                aria-label="Dismiss location preview card"
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
              {activeLocation.description}
            </p>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={
                  activeLocation.lat && activeLocation.lng
                    ? `https://www.google.com/maps/dir/?api=1&destination=${activeLocation.lat},${activeLocation.lng}`
                    : COLLEGE_LOCATION_CONFIG.googleMapsUrl || 'https://maps.app.goo.gl/DvSjugSxvfYGaGAo6'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors cursor-pointer"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Get Directions</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>

              <button
                onClick={() => setDetailsModalLocation(activeLocation)}
                className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 text-xs font-semibold transition-colors cursor-pointer"
              >
                View Details
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 5. Directory Grid Below Map */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            JIS University Campus Directory ({filteredLocations.length})
          </h2>
          <span className="text-xs text-slate-500 dark:text-slate-400">Click any card to pinpoint on map</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredLocations.map(loc => (
            <div
              key={loc.id}
              onClick={() => {
                setActiveLocation(loc);
                window.scrollTo({ top: 120, behavior: 'smooth' });
              }}
              className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                activeLocation?.id === loc.id
                  ? 'bg-indigo-50/50 dark:bg-indigo-950/30 border-indigo-300 dark:border-indigo-600 ring-2 ring-indigo-200 dark:ring-indigo-900/50'
                  : 'bg-white dark:bg-slate-900/90 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                    {loc.category}
                  </span>
                  <h3 className="text-xs font-bold text-slate-900 dark:text-white mt-0.5">{loc.name}</h3>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                    {loc.block} · {loc.floor}
                  </p>
                </div>
                <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400">
                  <MapPin className="w-4 h-4" />
                </div>
              </div>
              <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                {loc.description}
              </p>
              {loc.address && (
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-2 truncate">
                  📍 {loc.address}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 6. Location Details Modal */}
      {detailsModalLocation && (
        <div
          onClick={() => setDetailsModalLocation(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150"
        >
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                  {detailsModalLocation.category} · {detailsModalLocation.code}
                </span>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                  {detailsModalLocation.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {detailsModalLocation.block} • {detailsModalLocation.floor}
                </p>
              </div>
              <button
                onClick={() => setDetailsModalLocation(null)}
                aria-label="Close location details modal"
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {detailsModalLocation.description}
            </p>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                <Clock className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <span className="font-semibold">Timing: </span>
                <span>{detailsModalLocation.openingHours}</span>
              </div>
              <div className="flex items-start gap-2 text-slate-700 dark:text-slate-300">
                <Info className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                <span className="font-semibold">Popular for: </span>
                <span>{detailsModalLocation.popularFor}</span>
              </div>
              {detailsModalLocation.address && (
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <MapPin className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span className="font-semibold">Address: </span>
                  <span className="truncate">{detailsModalLocation.address}</span>
                </div>
              )}
              {detailsModalLocation.contact && (
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <Phone className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span className="font-semibold">Desk Contact: </span>
                  <span className="font-mono">{detailsModalLocation.contact}</span>
                </div>
              )}
            </div>

            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">Available Services & Features:</p>
              <div className="flex flex-wrap gap-2">
                {detailsModalLocation.services.map(s => (
                  <span
                    key={s}
                    className="text-xs font-medium px-3 py-1 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 border border-indigo-100 dark:border-indigo-900/40 flex items-center gap-1.5"
                  >
                    <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                    <span>{s}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <a
                href={
                  detailsModalLocation.lat && detailsModalLocation.lng
                    ? `https://www.google.com/maps/dir/?api=1&destination=${detailsModalLocation.lat},${detailsModalLocation.lng}`
                    : COLLEGE_LOCATION_CONFIG.googleMapsUrl || 'https://maps.app.goo.gl/DvSjugSxvfYGaGAo6'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors flex items-center gap-1.5 cursor-pointer shadow-md"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>Navigate via Google Maps</span>
                <ExternalLink className="w-3 h-3 ml-0.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
