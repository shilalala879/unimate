import React, { useState } from 'react';
import { FACILITIES } from '../data/mockData';
import { Facility } from '../types';
import { BackButton } from '../components/common/BackButton';
import {
  Building2,
  Clock,
  MapPin,
  Check,
  Search,
  X,
  CreditCard,
  ShieldCheck,
  Users,
  Compass,
} from 'lucide-react';

export const FacilitiesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPricing, setFilterPricing] = useState<'All' | 'FREE' | 'PAID'>('All');
  const [activeFacilityModal, setActiveFacilityModal] = useState<Facility | null>(null);

  const filteredFacilities = FACILITIES.filter(fac => {
    const matchesPricing = filterPricing === 'All' || fac.pricing === filterPricing;
    const matchesSearch =
      !searchQuery ||
      fac.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fac.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPricing && matchesSearch;
  });

  return (
    <div className="space-y-6 pb-20">
      {/* Universal Page Back Button */}
      <BackButton label="Back to Dashboard" showBreadcrumb={true} currentPageTitle="Campus Facilities" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Campus Facilities & Amenities
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Complete guide to campus services, reading halls, sports arenas, shuttle routes, and dining.
          </p>
        </div>

        <div className="w-full md:w-80">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search facilities or amenities..."
              className="w-full pl-9 pr-3 py-2 text-xs bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-1 focus:ring-indigo-500 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-2xs"
            />
          </div>
        </div>
      </div>

      {/* Pricing Filters */}
      <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        {(['All', 'FREE', 'PAID'] as const).map(p => (
          <button
            key={p}
            onClick={() => setFilterPricing(p)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
              filterPricing === p
                ? 'bg-slate-900 dark:bg-indigo-600 text-white shadow-xs'
                : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
            }`}
          >
            {p === 'All' ? 'All Services' : p === 'FREE' ? 'Free Facilities' : 'Paid / Subsidized'}
          </button>
        ))}
      </div>

      {/* Facilities Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredFacilities.map(fac => (
          <div
            key={fac.id}
            onClick={() => setActiveFacilityModal(fac)}
            className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-600/70 hover:shadow-md transition-all flex flex-col justify-between cursor-pointer group"
          >
            <div>
              {/* Badges: FREE, PAID, REGISTRATION REQUIRED */}
              <div className="flex items-center gap-1.5 flex-wrap mb-2.5">
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    fac.pricing === 'FREE'
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800'
                      : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800'
                  }`}
                >
                  {fac.pricing}
                </span>

                {fac.registrationRequired ? (
                  <span className="text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-900/40 px-2 py-0.5 rounded">
                    REGISTRATION REQUIRED
                  </span>
                ) : (
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded">
                    Walk-in Access
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-slate-900 dark:text-white">{fac.name}</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">{fac.description}</p>

              <div className="mt-3.5 space-y-1.5 text-xs text-slate-600 dark:text-slate-300 pt-3 border-t border-slate-100 dark:border-slate-800">
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>{fac.location}</span>
                </p>
                <p className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>{fac.openingHours}</span>
                </p>
              </div>

              {/* Amenities */}
              <div className="flex flex-wrap gap-1 mt-3">
                {fac.amenities.slice(0, 3).map(a => (
                  <span
                    key={a}
                    className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-100 dark:border-slate-700"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
              <span className="text-[11px] text-slate-400 truncate max-w-[170px]">
                {fac.contactPerson}
              </span>
              <button
                onClick={() => setActiveFacilityModal(fac)}
                className="font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 cursor-pointer"
              >
                View Rules & Pass →
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Facility Details Modal */}
      {activeFacilityModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div
            className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-200 dark:border-slate-800 space-y-4"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-1.5">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      activeFacilityModal.pricing === 'FREE'
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                        : 'bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300'
                    }`}
                  >
                    {activeFacilityModal.pricing}
                  </span>
                  {activeFacilityModal.registrationRequired && (
                    <span className="text-[10px] font-bold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded">
                      REGISTRATION REQUIRED
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-2">
                  {activeFacilityModal.name}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{activeFacilityModal.location}</p>
              </div>
              <button
                onClick={() => setActiveFacilityModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeFacilityModal.description}
            </p>

            <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-700/80 space-y-2 text-xs text-slate-700 dark:text-slate-300">
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Operating Schedule:</span>
                <span className="font-semibold">{activeFacilityModal.openingHours}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Contact / In-charge:</span>
                <span className="font-semibold">{activeFacilityModal.contactPerson}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 dark:text-slate-400">Access Requirement:</span>
                <span>
                  {activeFacilityModal.registrationRequired
                    ? 'Requires student ID activation or booking'
                    : 'Open walk-in with smart RFID card'}
                </span>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold text-slate-800 dark:text-slate-200 mb-2">Available Amenities:</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300">
                {activeFacilityModal.amenities.map(am => (
                  <div key={am} className="flex items-center gap-1.5 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700">
                    <Check className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                    <span className="truncate">{am}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setActiveFacilityModal(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-600 dark:hover:bg-indigo-500 transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
