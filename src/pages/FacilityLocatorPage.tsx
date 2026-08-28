import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin,
  Search,
  SlidersHorizontal,
  Building2,
  PhoneCall,
  Navigation,
  Clock,
  HeartPulse,
  Filter,
  Calendar,
  Layers,
  List,
  Map as MapIcon,
  CheckCircle,
  Bed,
  User,
  ShieldCheck,
  Flame,
  ArrowRight,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { HealthcareFacility } from '../types';
import L from 'leaflet';

export const FacilityLocatorPage: React.FC = () => {
  const { facilities, setActiveTab, setEmergencyModalOpen, addAppointment, t } = useApp();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [maxRadiusKm, setMaxRadiusKm] = useState<number>(30);
  const [viewMode, setViewMode] = useState<'both' | 'map' | 'list'>('both');
  const [selectedFacility, setSelectedFacility] = useState<HealthcareFacility | null>(facilities[0]);
  const [bookingModalFacility, setBookingModalFacility] = useState<HealthcareFacility | null>(null);

  // Map DOM ref
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const leafletMapRef = useRef<L.Map | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);

  // User coordinate (Narsampet, Warangal default)
  const userLat = 17.9255;
  const userLng = 79.8974;

  const categories = [
    'All',
    'Primary Health Centre',
    'Community Health Centre',
    'Hospital',
    'Pharmacy',
    'Ambulance',
    'Diagnostic Centre',
    'Clinic',
  ];

  // Filter facilities
  const filteredFacilities = facilities.filter((fac) => {
    const matchesCat = selectedCategory === 'All' || fac.type === selectedCategory;
    const matchesSearch =
      fac.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fac.village.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fac.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fac.services.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRadius = (fac.distanceKm || 0) <= maxRadiusKm;
    return matchesCat && matchesSearch && matchesRadius;
  });

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!leafletMapRef.current) {
      const map = L.map(mapContainerRef.current, {
        center: [userLat, userLng],
        zoom: 12,
        zoomControl: true,
      });

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
      }).addTo(map);

      // User location marker
      const userIcon = L.divIcon({
        className: 'custom-user-pin',
        html: `<div style="background-color:#16a34a; width:22px; height:22px; border:3px solid white; border-radius:50%; box-shadow:0 0 10px rgba(0,0,0,0.5);"></div>`,
        iconSize: [22, 22],
        iconAnchor: [11, 11],
      });

      L.marker([userLat, userLng], { icon: userIcon })
        .addTo(map)
        .bindPopup('<b>📍 Your Village Location</b><br>Narsampet, Warangal');

      markersGroupRef.current = L.layerGroup().addTo(map);
      leafletMapRef.current = map;
    }

    return () => {
      // Map cleanup on unmount if needed
    };
  }, []);

  // Update Markers whenever filtered facilities change
  useEffect(() => {
    if (!leafletMapRef.current || !markersGroupRef.current) return;

    markersGroupRef.current.clearLayers();

    filteredFacilities.forEach((fac) => {
      const getPinColor = () => {
        if (fac.type === 'Hospital') return '#dc2626';
        if (fac.type === 'Community Health Centre') return '#2563eb';
        if (fac.type === 'Primary Health Centre') return '#0d9488';
        if (fac.type === 'Ambulance') return '#f97316';
        if (fac.type === 'Pharmacy') return '#16a34a';
        return '#6366f1';
      };

      const icon = L.divIcon({
        className: 'custom-fac-pin',
        html: `<div style="background-color:${getPinColor()}; color:white; width:30px; height:30px; border:2px solid white; border-radius:8px; display:flex; align-items:center; justify-content:center; font-weight:bold; font-size:14px; box-shadow:0 2px 8px rgba(0,0,0,0.3);">🏥</div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      });

      const marker = L.marker([fac.latitude, fac.longitude], { icon })
        .addTo(markersGroupRef.current!)
        .bindPopup(`
          <div style="font-family:sans-serif; min-width:160px;">
            <b style="font-size:13px; color:#0f172a;">${fac.name}</b><br/>
            <span style="font-size:11px; color:#0d9488; font-weight:bold;">${fac.type}</span><br/>
            <span style="font-size:11px; color:#64748b;">📍 ${fac.distanceKm} km away</span><br/>
            <a href="tel:${fac.phone}" style="display:inline-block; margin-top:4px; font-size:11px; color:#16a34a; font-weight:bold;">📞 Call: ${fac.phone}</a>
          </div>
        `);

      marker.on('click', () => {
        setSelectedFacility(fac);
      });
    });
  }, [filteredFacilities]);

  const handlePanToFacility = (fac: HealthcareFacility) => {
    setSelectedFacility(fac);
    if (leafletMapRef.current) {
      leafletMapRef.current.flyTo([fac.latitude, fac.longitude], 14, { duration: 1.2 });
    }
  };

  const handleQuickBookAppointment = (fac: HealthcareFacility) => {
    addAppointment({
      userId: 'usr-1',
      userName: 'Ramesh Goud',
      userPhone: '+91 98480 12345',
      facilityId: fac.id,
      facilityName: fac.name,
      department: 'General OPD',
      date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      timeSlot: '10:00 AM - 10:30 AM',
      type: 'In-person',
      reason: 'General health evaluation & vital check',
      preferredLanguage: 'te',
      status: 'Requested',
    });
    setBookingModalFacility(null);
    setActiveTab('appointments');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      {/* Header & Search */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2.5">
              <Building2 className="w-8 h-8 text-health-600" />
              {t('findHealthcare')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              Interactive OpenStreetMap showing rural PHCs, CHCs, hospitals, 24x7 pharmacies, and ambulance hubs.
            </p>
          </div>

          {/* View Toggles */}
          <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl self-start md:self-auto">
            <button
              onClick={() => setViewMode('both')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                viewMode === 'both' ? 'bg-white text-health-800 shadow' : 'text-slate-600'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Split View</span>
            </button>
            <button
              onClick={() => setViewMode('map')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                viewMode === 'map' ? 'bg-white text-health-800 shadow' : 'text-slate-600'
              }`}
            >
              <MapIcon className="w-3.5 h-3.5" />
              <span>Map Only</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center gap-1.5 ${
                viewMode === 'list' ? 'bg-white text-health-800 shadow' : 'text-slate-600'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>List Only</span>
            </button>
          </div>
        </div>

        {/* Search & Radius Slider */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
          <div className="md:col-span-8 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by facility name, village (Narsampet, Duggondi, Chennur), or service..."
              className="w-full pl-11 pr-4 py-2.5 rounded-2xl border border-slate-300 text-sm focus:ring-2 focus:ring-health-500 focus:outline-none bg-slate-50/50"
            />
          </div>

          <div className="md:col-span-4 flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-200">
            <SlidersHorizontal className="w-4 h-4 text-slate-500 flex-shrink-0" />
            <div className="flex-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>Radius Distance:</span>
                <span className="text-health-700 font-mono">{maxRadiusKm} km</span>
              </div>
              <input
                type="range"
                min={5}
                max={50}
                step={5}
                value={maxRadiusKm}
                onChange={(e) => setMaxRadiusKm(Number(e.target.value))}
                className="w-full accent-health-600 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition border ${
                selectedCategory === cat
                  ? 'bg-health-600 text-white border-health-700 shadow-sm'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
            >
              {cat === 'All' ? '🌟 All Facilities' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Map & Facility List Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Leaflet Map Column */}
        {(viewMode === 'both' || viewMode === 'map') && (
          <div
            className={`${
              viewMode === 'map' ? 'lg:col-span-12' : 'lg:col-span-7'
            } bg-white rounded-3xl p-3 border border-slate-200 shadow-sm space-y-3`}
          >
            <div className="h-[480px] w-full rounded-2xl overflow-hidden relative shadow-inner border border-slate-200">
              <div ref={mapContainerRef} className="w-full h-full" />
            </div>

            <div className="flex flex-wrap items-center justify-between text-xs text-slate-600 px-2">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" /> You
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-red-600 inline-block" /> Hospital
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-teal-600 inline-block" /> PHC/CHC
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-orange-500 inline-block" /> 108 Base
                </span>
              </div>
              <span className="font-bold text-health-800">
                Found {filteredFacilities.length} facilities
              </span>
            </div>
          </div>
        )}

        {/* Facility Cards List Column */}
        {(viewMode === 'both' || viewMode === 'list') && (
          <div
            className={`${
              viewMode === 'list' ? 'lg:col-span-12' : 'lg:col-span-5'
            } space-y-4 max-h-[560px] overflow-y-auto pr-1`}
          >
            {filteredFacilities.length === 0 ? (
              <div className="bg-white p-8 rounded-3xl border border-dashed border-slate-300 text-center space-y-3">
                <Building2 className="w-10 h-10 text-slate-400 mx-auto" />
                <h4 className="text-base font-bold text-slate-800">No healthcare facilities found</h4>
                <p className="text-xs text-slate-600">
                  Try expanding the search radius slider or choosing "All Facilities".
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setMaxRadiusKm(50);
                    setSearchTerm('');
                  }}
                  className="px-4 py-2 bg-health-600 text-white rounded-xl text-xs font-bold"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              filteredFacilities.map((fac) => {
                const isSelected = selectedFacility?.id === fac.id;
                return (
                  <div
                    key={fac.id}
                    onClick={() => handlePanToFacility(fac)}
                    className={`p-5 rounded-3xl border transition cursor-pointer space-y-3 ${
                      isSelected
                        ? 'bg-health-50/80 border-2 border-health-500 shadow-md'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span
                          className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                            fac.type === 'Hospital'
                              ? 'bg-red-100 text-red-800'
                              : fac.type.includes('Centre')
                              ? 'bg-teal-100 text-teal-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}
                        >
                          {fac.type}
                        </span>
                        <h3 className="text-base font-bold text-slate-900 mt-1 leading-snug">
                          {fac.name}
                        </h3>
                        <p className="text-xs text-slate-600 flex items-center gap-1 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                          <span>{fac.address}</span>
                        </p>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <div className="text-sm font-black font-mono text-health-800 bg-white px-2.5 py-1 rounded-xl border border-slate-200">
                          {fac.distanceKm} km
                        </div>
                        <div className="text-[10px] text-slate-600 mt-1">
                          {fac.isOpen24x7 ? '🟢 24x7 Open' : '🟡 OPD Open'}
                        </div>
                      </div>
                    </div>

                    {/* Services Tags */}
                    <div className="flex flex-wrap gap-1">
                      {fac.services.slice(0, 3).map((srv, idx) => (
                        <span
                          key={idx}
                          className="bg-slate-100 text-slate-700 text-[10px] px-2 py-0.5 rounded-md font-medium"
                        >
                          ✓ {srv}
                        </span>
                      ))}
                      {fac.services.length > 3 && (
                        <span className="text-[10px] text-slate-600 font-semibold self-center">
                          +{fac.services.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Doctor in Charge / Beds */}
                    {(fac.doctorInCharge || fac.availableBeds) && (
                      <div className="text-xs text-slate-700 flex items-center justify-between pt-1 border-t border-slate-100">
                        {fac.doctorInCharge && (
                          <span className="flex items-center gap-1">
                            <User className="w-3.5 h-3.5 text-health-600" />
                            <strong>Doctor:</strong> {fac.doctorInCharge}
                          </span>
                        )}
                        {fac.availableBeds && (
                          <span className="flex items-center gap-1">
                            <Bed className="w-3.5 h-3.5 text-blue-600" />
                            <strong>Beds:</strong> {fac.availableBeds}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                      <a
                        href={`tel:${fac.phone}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex-1 bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-health-600" />
                        <span>Call ({fac.phone})</span>
                      </a>

                      <a
                        href={`https://www.google.com/maps/dir/?api=1&destination=${fac.latitude},${fac.longitude}`}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="bg-slate-800 hover:bg-slate-900 text-white px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-1 transition"
                      >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>Route</span>
                      </a>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setBookingModalFacility(fac);
                        }}
                        className="bg-health-600 hover:bg-health-700 text-white px-3 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Quick Booking Modal */}
      {bookingModalFacility && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <h3 className="font-black text-slate-900 text-base">Request Appointment</h3>
              <button onClick={() => setBookingModalFacility(null)} className="text-slate-400 hover:text-slate-600 font-bold">
                ✕
              </button>
            </div>

            <div>
              <div className="text-xs text-slate-600">Selected Facility:</div>
              <div className="text-sm font-bold text-slate-900">{bookingModalFacility.name}</div>
              <div className="text-xs text-health-700">{bookingModalFacility.address}</div>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Select Consultation Type</label>
                <select className="w-full p-2.5 rounded-xl border border-slate-300 bg-white font-semibold">
                  <option>In-person Consultation (OPD)</option>
                  <option>Teleconsultation Call</option>
                  <option>Routine Follow-up</option>
                  <option>General Checkup</option>
                </select>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Reason for Visit</label>
                <input
                  type="text"
                  defaultValue="General health checkup & blood sugar review"
                  className="w-full p-2.5 rounded-xl border border-slate-300 font-medium"
                />
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Preferred Slot</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="date"
                    defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                    className="p-2 border rounded-xl"
                  />
                  <select className="p-2 border rounded-xl bg-white font-semibold">
                    <option>10:00 AM - 10:30 AM</option>
                    <option>11:30 AM - 12:00 PM</option>
                    <option>02:00 PM - 02:30 PM</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-3 border-t">
              <button
                onClick={() => setBookingModalFacility(null)}
                className="px-4 py-2 bg-slate-100 text-slate-700 rounded-xl text-xs font-bold"
              >
                Cancel
              </button>
              <button
                onClick={() => handleQuickBookAppointment(bookingModalFacility)}
                className="px-5 py-2 bg-health-600 hover:bg-health-700 text-white rounded-xl text-xs font-bold shadow"
              >
                Confirm Appointment Request
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
