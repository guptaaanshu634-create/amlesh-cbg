import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  Bell,
  Bus,
  Calendar,
  Check,
  ChevronLeft,
  Clock,
  Heart,
  MapPin,
  Pencil,
  PlugZap,
  Radio,
  RefreshCw,
  Route,
  Snowflake,
  Star,
  Ticket,
  BedDouble,
  Armchair,
  X,
} from 'lucide-react';
import { INTERSTATE_BUSES, INTERSTATE_CITIES, INTERSTATE_DATES, LOCAL_BUSES } from '../data/mockData';
import { BookingMode, BusFilterType, InterstateBus, LocalBus } from '../types/bus';
import { PinkCoachSvg, PurpleYellowCoachSvg } from '../components/common/BusArtwork';
import { InAppOverlay } from '../components/common/InAppOverlay';
import { HorizontalScrollStrip } from '../components/common/HorizontalScrollStrip';
import { useAuth } from '../context/AuthContext';

interface BusListScreenProps {
  mode: BookingMode;
  from: string;
  to: string;
  journeyDate?: string;
  passengerCount?: number;
  filter: BusFilterType;
  onChangeFilter: (f: BusFilterType) => void;
  onBack: () => void;
  onSwap: () => void;
  onNotifications: () => void;
  onTrackLocalBus: (bus: LocalBus) => void;
  onBookLocalBus: (bus: LocalBus) => void;
  onSelectInterstateBus: (bus: InterstateBus) => void;
  onUpdateInterstateRoute?: (from: string, to: string, passengers: number) => void;
}

const BusSkeletonCard: React.FC = () => (
  <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs animate-pulse">
    <div className="flex items-start gap-3">
      <div className="w-24 h-20 rounded-2xl bg-[#EFEAF8] shrink-0" />
      <div className="flex-1 space-y-2.5">
        <div className="flex justify-between">
          <div className="h-4 w-32 bg-[#EFEAF8] rounded-md" />
          <div className="h-6 w-12 bg-[#EFEAF8] rounded-md" />
        </div>
        <div className="h-3 w-20 bg-[#F4F2F8] rounded" />
        <div className="h-3 w-40 bg-[#F4F2F8] rounded" />
      </div>
    </div>
    <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
      <div className="h-8 bg-[#F4F2F8] rounded-xl" />
      <div className="grid grid-cols-2 gap-2.5">
        <div className="h-9 bg-[#EFEAF8] rounded-full" />
        <div className="h-9 bg-[#EFEAF8] rounded-full" />
      </div>
    </div>
  </div>
);

export const BusListScreen: React.FC<BusListScreenProps> = ({
  mode,
  from,
  to,
  journeyDate = '12 June 2026',
  passengerCount = 1,
  filter,
  onChangeFilter,
  onBack,
  onSwap,
  onNotifications,
  onTrackLocalBus,
  onBookLocalBus,
  onSelectInterstateBus,
  onUpdateInterstateRoute,
}) => {
  const { favoriteBusIds, toggleFavoriteBus } = useAuth();
  const [selectedDateId, setSelectedDateId] = useState(INTERSTATE_DATES[0].id);
  const [loading, setLoading] = useState(true);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [draftFrom, setDraftFrom] = useState(from);
  const [draftTo, setDraftTo] = useState(to);
  const [draftPax, setDraftPax] = useState(passengerCount);

  const triggerReload = () => {
    setLoading(true);
    const id = setTimeout(() => setLoading(false), 550);
    return () => clearTimeout(id);
  };

  useEffect(() => {
    const cleanup = triggerReload();
    return cleanup;
  }, [mode, from, to, filter, selectedDateId]);

  const toggleFav = (id: string) => {
    toggleFavoriteBus(id);
  };

  const selectedDateObj =
    INTERSTATE_DATES.find((d) => d.id === selectedDateId) || INTERSTATE_DATES[0];

  if (mode === 'local') {
    const filteredLocal = LOCAL_BUSES.filter((b) => {
      if (filter === 'pink') return b.isPink;
      if (filter === 'express') return b.name.includes('Express');
      if (filter === 'ac') return b.busType.toLowerCase().includes('ac');
      return true;
    });

    return (
      <div className="min-h-full bg-[#F9F8FC] pb-6">
        <header className="bg-white px-4 pt-3 pb-2.5 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white border border-[#ECE8F4] flex items-center justify-center text-[#1A1625]"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="text-center">
            <h1 className="text-[17px] font-bold text-[#521C8E]">Select Bus</h1>
            <p className="text-[11px] text-[#7A7588] tabular-nums">
              {journeyDate} · {passengerCount} {passengerCount > 1 ? 'Passengers' : 'Passenger'}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={triggerReload}
              aria-label="Refresh bus timings"
              className="w-9 h-9 rounded-full bg-white border border-[#ECE8F4] flex items-center justify-center text-[#521C8E]"
            >
              <RefreshCw size={15} className={loading ? 'animate-spin' : ''} />
            </button>
            <button
              type="button"
              onClick={onNotifications}
              className="relative w-9 h-9 rounded-full bg-white border border-[#ECE8F4] flex items-center justify-center text-[#1A1625]"
            >
              <Bell size={17} />
              <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#521C8E]" />
            </button>
          </div>
        </header>

        {/* Route summary bar */}
        <div className="px-4 mt-3">
          <div className="bg-white rounded-2xl p-3 border border-[#ECE8F4] shadow-xs flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#521C8E] shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-[#8A8696]">From</p>
                <p className="text-xs font-bold text-[#1A1625] truncate">{from}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onSwap();
                triggerReload();
              }}
              aria-label="Swap route"
              className="w-8 h-8 rounded-full bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center shrink-0 active:rotate-180 transition-transform"
            >
              <ArrowLeftRight size={14} />
            </button>
            <div className="flex items-center gap-2 min-w-0">
              <MapPin size={14} className="text-[#521C8E] shrink-0" />
              <div className="min-w-0">
                <p className="text-[10px] text-[#8A8696]">To</p>
                <p className="text-xs font-bold text-[#1A1625] truncate">{to}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Local filter pills */}
        <div className="px-4 mt-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            { key: 'all' as BusFilterType, label: 'All Buses' },
            { key: 'pink' as BusFilterType, label: '🌸 Pink Bus' },
            { key: 'ac' as BusFilterType, label: 'AC Bus' },
            { key: 'express' as BusFilterType, label: 'Express' },
          ].map((c) => (
            <button
              key={c.key}
              type="button"
              onClick={() => onChangeFilter(c.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border whitespace-nowrap transition-colors ${
                filter === c.key
                  ? 'bg-[#521C8E] text-white border-[#521C8E]'
                  : 'bg-white text-[#1A1625] border-[#ECE8F4]'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Local Bus Cards */}
        <div className="px-4 mt-3 space-y-3.5">
          {loading ? (
            <>
              <BusSkeletonCard />
              <BusSkeletonCard />
            </>
          ) : (
            filteredLocal.map((bus) => (
              <div
                key={bus.id}
                role="button"
                tabIndex={0}
                onClick={() => onBookLocalBus(bus)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onBookLocalBus(bus);
                  }
                }}
                className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-[0_8px_24px_rgba(82,28,142,0.06)] relative overflow-hidden cursor-pointer hover:border-[#521C8E]/35 active:scale-[0.99] transition-all"
              >
                {bus.isPink && (
                  <div className="inline-flex items-center gap-1 bg-[#FDF2F8] text-[#F03881] px-2.5 py-0.5 rounded-full text-[10px] font-bold mb-2">
                    <span>🌸</span>
                    <span>Pink Bus</span>
                  </div>
                )}

                <div className="flex items-start justify-between gap-3">
                  <div className="w-24 h-20 rounded-2xl bg-[#F8F7FC] border border-[#ECE8F4] flex items-center justify-center shrink-0">
                    {bus.isPink ? (
                      <PinkCoachSvg className="w-22 h-16" />
                    ) : (
                      <PurpleYellowCoachSvg className="w-22 h-16" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h2 className="text-base font-extrabold text-[#521C8E] truncate">
                          {bus.name}
                        </h2>
                        <p className="text-xs text-[#7A7588] font-medium tabular-nums">
                          {bus.busNumber}
                        </p>
                      </div>
                      <span className="px-3 py-1 rounded-lg bg-[#521C8E] text-white text-sm font-bold tabular-nums">
                        ₹{bus.fare}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#1A1625]">
                        <Star size={13} className="fill-[#FACC15] text-[#FACC15]" />
                        {bus.rating}
                      </span>
                      <span className="text-[#D1D5DB]">|</span>
                      <span className="px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 text-[10px] font-semibold">
                        {bus.busType}
                      </span>
                      {bus.isPink ? (
                        <span className="px-2 py-0.5 rounded-md bg-[#FDF2F8] text-[#F03881] text-[10px] font-semibold">
                          ♀ Women Only
                        </span>
                      ) : bus.id === 'local-3' ? (
                        <span className="text-[11px] font-semibold text-[#16A34A]">
                          {bus.seatsLeft} Seats Left
                        </span>
                      ) : null}
                    </div>
                  </div>
                </div>

                {/* Stop timeline */}
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between text-[11px]">
                    <div>
                      <p className="text-[#521C8E] font-semibold">Current Stop</p>
                      <p className="font-bold text-[#1A1625]">{bus.currentStop}</p>
                      <p className="text-[#7A7588] tabular-nums">{bus.currentStopTime}</p>
                    </div>

                    <div className="flex-1 mx-2 flex items-center">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          bus.isPink ? 'bg-[#F03881]' : 'bg-[#521C8E]'
                        }`}
                      />
                      <div className="flex-1 border-b border-dashed border-slate-300 mx-1" />
                      <Bus size={15} className={bus.isPink ? 'text-[#F03881]' : 'text-[#521C8E]'} />
                    </div>

                    <div className="text-right">
                      <p className="text-[#521C8E] font-semibold">Next Stop</p>
                      <p className="font-bold text-[#1A1625]">{bus.nextStop}</p>
                      <p className="text-[#7A7588] tabular-nums">{bus.nextStopTime}</p>
                    </div>
                  </div>

                  <div className="mt-2.5 bg-[#F7F6FA] rounded-xl px-3 py-2 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Clock size={15} className="text-[#5C5868]" />
                      <div>
                        <p className="text-[10px] text-[#8A8696]">Estimated Arrival</p>
                        <p className="font-bold text-[#1A1625] tabular-nums">{bus.etaText}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Route size={15} className="text-[#521C8E]" />
                      <div>
                        <p className="text-[10px] text-[#8A8696]">Distance</p>
                        <p className="font-bold text-[#1A1625] tabular-nums">{bus.distanceKm}</p>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mt-3">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onTrackLocalBus(bus);
                      }}
                      className="py-2.5 rounded-full border border-[#521C8E] text-[#521C8E] font-semibold text-xs flex items-center justify-center gap-1.5 hover:bg-[#F5F1FB]"
                    >
                      <Route size={14} />
                      <span>Track Live</span>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onBookLocalBus(bus);
                      }}
                      className={`py-2.5 rounded-full text-white font-semibold text-xs flex items-center justify-center gap-1.5 shadow-sm ${
                        bus.isPink
                          ? 'bg-[#F03881] hover:bg-[#DB2777]'
                          : 'bg-[#521C8E] hover:bg-[#3E136D]'
                      }`}
                    >
                      <Ticket size={14} />
                      <span>Book Ticket</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  // Interstate Buses View
  const filteredInterstate = INTERSTATE_BUSES.filter((b) => {
    if (filter === 'pink') return b.isPink;
    if (filter === 'sleeper') return false;
    return true;
  });

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6 relative">
      <header className="bg-white px-4 pt-3 pb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white border border-[#ECE8F4] flex items-center justify-center text-[#1A1625] shrink-0"
          >
            <ChevronLeft size={20} />
          </button>
          <div className="min-w-0">
            <h1 className="text-base font-extrabold text-[#1A1625] truncate">Interstate Buses</h1>
            <p className="text-xs font-medium text-[#5C5868] truncate">
              {from} → {to}
            </p>
            <p className="text-[11px] font-semibold text-[#521C8E] tabular-nums">
              {selectedDateObj.fullDate} • {passengerCount}{' '}
              {passengerCount > 1 ? 'Passengers' : 'Passenger'}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setDraftFrom(from);
            setDraftTo(to);
            setDraftPax(passengerCount);
            setShowEditModal(true);
          }}
          className="px-3 py-1.5 rounded-xl border border-[#E5DFF3] text-xs font-semibold text-[#1A1625] flex items-center gap-1 shrink-0 hover:bg-[#F5F1FB]"
        >
          <Pencil size={12} />
          <span>Edit</span>
        </button>
      </header>

      {/* Date Strip */}
      <HorizontalScrollStrip className="bg-white px-4 py-2.5 flex items-center gap-2 border-b border-slate-100">
        {INTERSTATE_DATES.map((d) => {
          const active = selectedDateId === d.id;
          return (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedDateId(d.id)}
              className={`px-3 py-1.5 rounded-xl border text-center shrink-0 transition-colors ${
                active
                  ? 'bg-[#521C8E] text-white border-[#521C8E]'
                  : 'bg-white text-[#1A1625] border-[#ECE8F4]'
              }`}
            >
              <p className={`text-[10px] font-medium ${active ? 'text-white/85' : 'text-[#7A7588]'}`}>
                {d.day}
              </p>
              <p className="text-xs font-bold whitespace-nowrap">{d.date}</p>
              <p
                className={`text-[11px] font-semibold tabular-nums ${
                  active ? 'text-white' : 'text-[#1A1625]'
                }`}
              >
                ₹{d.fare}
              </p>
            </button>
          );
        })}
        <button
          type="button"
          onClick={() => setShowCalendarModal(true)}
          className="px-3 py-2.5 rounded-xl border border-[#ECE8F4] bg-white text-[#521C8E] flex flex-col items-center justify-center shrink-0 hover:bg-[#F5F1FB]"
        >
          <Calendar size={16} />
          <span className="text-[10px] font-semibold mt-0.5 text-[#1A1625]">Calendar</span>
        </button>
      </HorizontalScrollStrip>

      {/* Filter Chips */}
      <HorizontalScrollStrip className="px-4 py-2.5 flex items-center gap-2">
        {[
          { key: 'all' as BusFilterType, label: 'All Buses', icon: <Bus size={13} /> },
          { key: 'pink' as BusFilterType, label: 'Pink Bus', icon: <span className="text-[11px]">🌸</span> },
          { key: 'ac' as BusFilterType, label: 'AC', icon: <Snowflake size={13} /> },
          { key: 'seat' as BusFilterType, label: 'Seat', icon: <Armchair size={13} /> },
          { key: 'sleeper' as BusFilterType, label: 'Sleeper', icon: <BedDouble size={13} /> },
        ].map((chip) => {
          const active = filter === chip.key;
          return (
            <button
              key={chip.key}
              type="button"
              onClick={() => onChangeFilter(chip.key)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border whitespace-nowrap shrink-0 transition-colors ${
                active
                  ? 'bg-[#521C8E] text-white border-[#521C8E]'
                  : 'bg-white text-[#1A1625] border-[#ECE8F4]'
              }`}
            >
              {chip.icon}
              <span>{chip.label}</span>
            </button>
          );
        })}
      </HorizontalScrollStrip>

      {/* Safety Banner */}
      <div className="px-4 mb-3">
        <div className="bg-[#F3EEFA] rounded-2xl px-4 py-3 flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-[#521C8E]">Travel safe with BSRTC</p>
            <p className="text-[10px] text-[#5C5868] mt-0.5">
              • Sanitized buses &nbsp;• Verified drivers &nbsp;• Live tracking
            </p>
          </div>
          <PurpleYellowCoachSvg className="w-16 h-11 shrink-0" />
        </div>
      </div>

      {/* Bus Cards */}
      <div className="px-4 space-y-3.5">
        {loading ? (
          <>
            <BusSkeletonCard />
            <BusSkeletonCard />
          </>
        ) : filteredInterstate.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center border border-[#ECE8F4]">
            <p className="text-sm font-bold text-[#1A1625]">No Sleeper coaches on this route</p>
            <p className="text-xs text-[#7A7588] mt-1 mb-3">
              All available coaches for {from} → {to} are AC Seater.
            </p>
            <button
              type="button"
              onClick={() => onChangeFilter('all')}
              className="px-4 py-2 rounded-full bg-[#521C8E] text-white text-xs font-semibold"
            >
              Show All Buses
            </button>
          </div>
        ) : (
          filteredInterstate.map((bus) => {
            const isFav = favoriteBusIds.includes(bus.id);
            return (
              <div
                key={bus.id}
                role="button"
                tabIndex={0}
                onClick={() => onSelectInterstateBus(bus)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectInterstateBus(bus);
                  }
                }}
                className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-[0_6px_20px_rgba(82,28,142,0.05)] cursor-pointer hover:border-[#521C8E]/35 active:scale-[0.99] transition-all"
              >
                {bus.isPink && (
                  <div className="inline-flex items-center gap-1 bg-[#FDF2F8] text-[#F03881] px-2.5 py-0.5 rounded-full text-[10px] font-bold mb-2">
                    <span>🌸</span>
                    <span>Pink Bus</span>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  <div className="w-24 h-20 rounded-2xl bg-[#F8F7FC] border border-[#ECE8F4] flex items-center justify-center shrink-0">
                    {bus.isPink ? (
                      <PinkCoachSvg className="w-22 h-16" />
                    ) : (
                      <PurpleYellowCoachSvg className="w-22 h-16" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h2 className="text-sm font-extrabold text-[#1A1625] truncate">{bus.name}</h2>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {bus.badge && (
                          <span
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                              bus.isPink
                                ? 'bg-[#FDF2F8] text-[#F03881]'
                                : 'bg-[#F5F1FB] text-[#521C8E]'
                            }`}
                          >
                            {bus.isPink ? '♀ ' : ''}
                            {bus.badge}
                          </span>
                        )}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleFav(bus.id);
                          }}
                          aria-label="Favorite bus"
                          className="text-[#8A8696] hover:text-[#F03881]"
                        >
                          <Heart
                            size={16}
                            className={isFav ? 'fill-[#F03881] text-[#F03881]' : ''}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-1 text-xs">
                      <div>
                        <p className="font-bold text-[#1A1625] tabular-nums">{bus.departureTime}</p>
                        <p className="text-[10px] text-[#7A7588]">{bus.fromStop}</p>
                      </div>
                      <div className="flex-1 px-1.5 text-center">
                        <p className="text-[10px] text-[#7A7588]">{bus.duration}</p>
                        <div className="flex items-center justify-center gap-1 text-[#8A8696]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#8A8696]" />
                          <span className="flex-1 border-b border-dashed border-[#CBD5E1]" />
                          <Clock size={11} />
                          <span className="flex-1 border-b border-dashed border-[#CBD5E1]" />
                          <span className="w-1.5 h-1.5 rounded-full bg-[#8A8696]" />
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-[#1A1625] tabular-nums">{bus.arrivalTime}</p>
                        <p className="text-[10px] text-[#7A7588]">{bus.toStop}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-slate-100">
                  <p className="text-[11px] font-semibold">
                    <span className="text-[#16A34A]">{bus.seatsLeft} Seats Left</span>
                    <span className="text-[#8A8696]"> | {bus.seatLayoutLabel}</span>
                  </p>
                  <p
                    className="text-base font-extrabold tabular-nums"
                    style={{ color: bus.isPink ? '#F03881' : '#521C8E' }}
                  >
                    ₹{bus.fare}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-2 mt-2.5">
                  <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                    <span className="px-1.5 py-1 rounded bg-[#F7F6FA] text-[9px] text-[#5C5868] flex items-center gap-0.5 whitespace-nowrap">
                      <Snowflake size={10} /> AC
                    </span>
                    <span className="px-1.5 py-1 rounded bg-[#F7F6FA] text-[9px] text-[#5C5868] flex items-center gap-0.5 whitespace-nowrap">
                      <PlugZap size={10} /> Charging
                    </span>
                    <span className="px-1.5 py-1 rounded bg-[#F7F6FA] text-[9px] text-[#5C5868] whitespace-nowrap">
                      Blanket
                    </span>
                    <span className="px-1.5 py-1 rounded bg-[#F7F6FA] text-[9px] text-[#5C5868] flex items-center gap-0.5 whitespace-nowrap">
                      <Radio size={10} /> Live Tracking
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectInterstateBus(bus);
                    }}
                    className={`px-4 py-2 rounded-full text-white text-xs font-bold shrink-0 shadow-sm ${
                      bus.isPink
                        ? 'bg-[#F03881] hover:bg-[#DB2777]'
                        : 'bg-[#521C8E] hover:bg-[#3E136D]'
                    }`}
                  >
                    View Seat
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Calendar Picker Modal */}
      <InAppOverlay
        open={showCalendarModal}
        onClose={() => setShowCalendarModal(false)}
        variant="sheet"
      >
        <div className="bg-white rounded-t-3xl w-full p-5 pb-7 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-extrabold text-[#521C8E]">Select Departure Date</h3>
              <button
                type="button"
                onClick={() => setShowCalendarModal(false)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>
            <div className="space-y-2">
              {INTERSTATE_DATES.map((d) => {
                const active = d.id === selectedDateId;
                return (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => {
                      setSelectedDateId(d.id);
                      setShowCalendarModal(false);
                    }}
                    className={`w-full px-4 py-3 rounded-2xl border flex items-center justify-between text-xs font-bold ${
                      active
                        ? 'bg-[#F5F1FB] border-[#521C8E] text-[#521C8E]'
                        : 'bg-white border-[#ECE8F4] text-[#1A1625]'
                    }`}
                  >
                    <span>
                      {d.day}, {d.fullDate}
                    </span>
                    <span className="flex items-center gap-2 tabular-nums">
                      <span>From ₹{d.fare}</span>
                      {active && <Check size={14} />}
                    </span>
                  </button>
                );
              })}
            </div>
        </div>
      </InAppOverlay>

      {/* Interstate Edit Route & Passengers Modal */}
      <InAppOverlay
        open={showEditModal}
        onClose={() => setShowEditModal(false)}
        variant="sheet"
      >
        <div className="bg-white rounded-t-3xl w-full p-5 pb-7 shadow-2xl space-y-3.5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-[#521C8E]">Edit Interstate Search</h3>
            <button
              type="button"
              onClick={() => setShowEditModal(false)}
              className="p-1.5 rounded-full hover:bg-slate-100"
            >
              <X size={18} />
            </button>
          </div>
          <div className="space-y-2.5 text-xs">
            <div>
              <label className="block font-semibold text-[#5C5868] mb-1">From City</label>
              <select
                value={draftFrom}
                onChange={(e) => setDraftFrom(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] bg-white font-bold text-[#1A1625]"
              >
                {INTERSTATE_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#5C5868] mb-1">To City</label>
              <select
                value={draftTo}
                onChange={(e) => setDraftTo(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] bg-white font-bold text-[#1A1625]"
              >
                {INTERSTATE_CITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block font-semibold text-[#5C5868] mb-1">Passengers</label>
              <div className="flex items-center justify-between bg-[#F5F1FB] rounded-xl p-2.5">
                <span className="font-bold text-[#1A1625]">Travelers</span>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setDraftPax((p) => Math.max(1, p - 1))}
                    className="w-8 h-8 rounded-lg bg-white border border-[#E5DFF3] font-bold text-[#521C8E]"
                  >
                    -
                  </button>
                  <span className="font-extrabold text-sm tabular-nums">{draftPax}</span>
                  <button
                    type="button"
                    onClick={() => setDraftPax((p) => Math.min(6, p + 1))}
                    className="w-8 h-8 rounded-lg bg-white border border-[#E5DFF3] font-bold text-[#521C8E]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              onUpdateInterstateRoute?.(draftFrom, draftTo, draftPax);
              setShowEditModal(false);
              triggerReload();
            }}
            className="w-full py-3 rounded-full bg-[#521C8E] text-white font-bold text-sm"
          >
            Update Buses
          </button>
        </div>
      </InAppOverlay>
    </div>
  );
};
