import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Clock, PlugZap, Radio, RotateCcw, Snowflake } from 'lucide-react';
import { SEAT_ROWS } from '../data/mockData';
import { InterstateBus } from '../types/bus';
import { StatusHeader } from '../components/common/StatusHeader';
import { PinkCoachSvg, PurpleYellowCoachSvg } from '../components/common/BusArtwork';
import { useAuth } from '../context/AuthContext';

interface SeatSelectionScreenProps {
  bus: InterstateBus;
  selectedSeats: string[];
  onToggleSeat: (seatId: string) => void;
  onClearSeats?: () => void;
  onBack: () => void;
  onContinue: () => void;
}

const SeatIcon: React.FC<{
  label: string;
  state: 'available' | 'selected' | 'booked';
  isPink: boolean;
  onClick?: () => void;
}> = ({ label, state, isPink, onClick }) => {
  const bg =
    state === 'selected'
      ? isPink
        ? 'bg-[#F03881] text-white border-[#F03881] shadow-md'
        : 'bg-[#521C8E] text-white border-[#521C8E] shadow-md'
      : state === 'booked'
      ? 'bg-[#D1D5DB] text-[#4B5563] border-[#9CA3AF] cursor-not-allowed'
      : 'bg-white text-[#1A1625] border-[#CBD5E1] hover:border-[#521C8E]';

  return (
    <motion.button
      type="button"
      disabled={state === 'booked'}
      onClick={onClick}
      whileTap={state === 'booked' ? undefined : { scale: 0.9 }}
      animate={state === 'selected' ? { scale: [1, 1.08, 1] } : { scale: 1 }}
      transition={{ duration: 0.18 }}
      aria-label={`Seat ${label} ${state}`}
      className={`relative w-11 h-12 rounded-xl border-2 flex items-center justify-center text-xs font-bold transition-colors ${bg}`}
    >
      <span className="tabular-nums">{label}</span>
      <span className="absolute -left-1 top-2.5 bottom-2.5 w-1 rounded-full bg-current opacity-25" />
      <span className="absolute -right-1 top-2.5 bottom-2.5 w-1 rounded-full bg-current opacity-25" />
    </motion.button>
  );
};

export const SeatSelectionScreen: React.FC<SeatSelectionScreenProps> = ({
  bus,
  selectedSeats,
  onToggleSeat,
  onClearSeats,
  onBack,
  onContinue,
}) => {
  const { favoriteBusIds, toggleFavoriteBus } = useAuth();
  const fav = favoriteBusIds.includes(bus.id);

  const rowLetters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const totalFare = bus.fare * selectedSeats.length;
  const accentColor = bus.isPink ? '#F03881' : '#521C8E';

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6">
      <StatusHeader
        title="Select Seats"
        subtitle={`${bus.fromStop} → ${bus.toStop}`}
        onBack={onBack}
        showFavorite
        isFavorite={fav}
        onToggleFavorite={() => toggleFavoriteBus(bus.id)}
      />

      {/* Bus Summary Card */}
      <div className="px-4 mt-2">
        <div className="bg-white rounded-3xl p-3.5 border border-[#ECE8F4] shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-20 h-16 rounded-2xl bg-[#F8F7FC] flex items-center justify-center shrink-0">
              {bus.isPink ? (
                <PinkCoachSvg className="w-20 h-14" />
              ) : (
                <PurpleYellowCoachSvg className="w-20 h-14" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h2 className="text-sm font-extrabold text-[#521C8E] truncate">{bus.name}</h2>
                {bus.isPink && (
                  <span className="px-2 py-0.5 rounded-md bg-[#FDF2F8] text-[#F03881] text-[10px] font-bold">
                    ♀ Women Only
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#1A1625] tabular-nums">
                    {bus.isPink ? '09:00 PM' : bus.departureTime}
                  </p>
                  <p className="text-[10px] text-[#7A7588]">{bus.fromStop}</p>
                </div>
                <div className="text-center px-2">
                  <p className="text-[10px] text-[#7A7588]">{bus.duration}</p>
                  <div className="flex items-center gap-1 text-[#8A8696]">
                    <span className="w-6 border-b border-dashed border-slate-300" />
                    <Clock size={11} />
                    <span className="w-6 border-b border-dashed border-slate-300" />
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-[#1A1625] tabular-nums">{bus.arrivalTime}</p>
                  <p className="text-[10px] text-[#7A7588]">{bus.toStop}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-[#5C5868]">
            <span className="flex items-center gap-1"><Snowflake size={12} /> AC</span>
            <span className="flex items-center gap-1"><PlugZap size={12} /> Charging</span>
            <span>Blanket</span>
            <span className="flex items-center gap-1"><Radio size={12} /> Live Tracking</span>
          </div>
        </div>
      </div>

      {/* Women Special Bus Banner */}
      {bus.isPink && (
        <div className="px-4 mt-3">
          <div className="rounded-2xl bg-[#FDF2F8] border border-[#FBCFE8] px-3.5 py-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-lg shadow-xs">
                👩🏻
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#F03881]">
                  This is a Women Special Bus
                </p>
                <p className="text-[10px] text-[#5C5868]">
                  Only Female Passengers are allowed
                </p>
              </div>
            </div>
            <span className="text-lg">🌸</span>
          </div>
        </div>
      )}

      {/* Legend & Multi-seat hint */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-2xl p-3 border border-[#ECE8F4] flex items-center justify-around text-xs font-medium text-[#1A1625]">
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-6 rounded border-2 border-[#CBD5E1] bg-white inline-block" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span
              className="w-5 h-6 rounded inline-block"
              style={{ backgroundColor: accentColor }}
            />
            <span>Selected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-5 h-6 rounded bg-[#D1D5DB] border border-[#9CA3AF] inline-block" />
            <span>Booked</span>
          </div>
        </div>
        <div className="flex items-center justify-between px-1 mt-1.5 text-[11px] text-[#7A7588]">
          <span>Tap multiple seats to book together (max 6)</span>
          {selectedSeats.length > 0 && onClearSeats && (
            <button
              type="button"
              onClick={onClearSeats}
              className="text-[#521C8E] font-bold flex items-center gap-1 hover:underline"
            >
              <RotateCcw size={11} />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Coach Seat Layout */}
      <div className="px-4 mt-2.5">
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] relative">
          <div className="mx-auto max-w-[260px] border-2 border-[#CBD5E1] rounded-[36px] p-4 relative">
            <div className="border-b border-[#E5E7EB] pb-3 mb-4 flex items-center justify-center gap-2 text-xs font-semibold text-[#5C5868]">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="9" />
                <circle cx="12" cy="12" r="2.5" />
                <path d="M12 3v6.5M4.5 16l5.5-2.5M19.5 16L14 13.5" />
              </svg>
              <span>Driver</span>
            </div>

            <div className="space-y-3 relative">
              {rowLetters.map((letter) => {
                const rowSeats = SEAT_ROWS.filter((s) => s.row === letter);
                const left = rowSeats.filter((s) => s.col <= 2);
                const right = rowSeats.filter((s) => s.col >= 3);
                return (
                  <div key={letter} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {left.map((seat) => (
                        <SeatIcon
                          key={seat.id}
                          label={seat.id}
                          state={
                            seat.status === 'booked'
                              ? 'booked'
                              : selectedSeats.includes(seat.id)
                              ? 'selected'
                              : 'available'
                          }
                          isPink={bus.isPink}
                          onClick={() => onToggleSeat(seat.id)}
                        />
                      ))}
                    </div>

                    <div className="w-px h-10 bg-slate-200" />

                    <div className="flex items-center gap-2">
                      {right.map((seat) => (
                        <SeatIcon
                          key={seat.id}
                          label={seat.id}
                          state={
                            seat.status === 'booked'
                              ? 'booked'
                              : selectedSeats.includes(seat.id)
                              ? 'selected'
                              : 'available'
                          }
                          isPink={bus.isPink}
                          onClick={() => onToggleSeat(seat.id)}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="hidden sm:flex flex-col justify-between absolute left-2 top-24 bottom-14 text-[10px] text-[#7A7588] font-medium">
            <span className="-rotate-90">Window</span>
            <span className="-rotate-90">Window</span>
            <span className="-rotate-90">Window</span>
          </div>
          <div className="hidden sm:flex flex-col justify-between absolute right-2 top-24 bottom-14 text-[10px] text-[#7A7588] font-medium">
            <span className="-rotate-90">Window</span>
            <span className="-rotate-90">Window</span>
            <span className="-rotate-90">Window</span>
          </div>
        </div>
      </div>

      {/* Bottom Selected Seats & Continue Bar */}
      <div className="px-4 mt-3.5 sticky bottom-3 z-20">
        <div className="bg-white rounded-3xl p-3.5 border border-[#ECE8F4] shadow-lg flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] text-[#7A7588]">
              {selectedSeats.length > 1 ? `Selected Seats (${selectedSeats.length})` : 'Selected Seat'}
            </p>
            <p
              className="text-sm font-extrabold truncate tabular-nums"
              style={{ color: accentColor }}
            >
              {selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}
            </p>
          </div>
          <div className="h-8 w-px bg-slate-200 shrink-0" />
          <div className="shrink-0">
            <p className="text-[11px] text-[#7A7588]">Total Fare</p>
            <p className="text-base font-extrabold tabular-nums" style={{ color: accentColor }}>
              ₹{totalFare}
            </p>
          </div>
          <button
            type="button"
            disabled={selectedSeats.length === 0}
            onClick={onContinue}
            className="px-5 py-2.5 rounded-full text-white font-bold text-sm flex items-center gap-1.5 shadow disabled:opacity-45 shrink-0 transition-opacity"
            style={{ backgroundColor: accentColor }}
          >
            <span>Continue</span>
            <ChevronRight
              size={16}
              className="bg-white rounded-full p-0.5"
              style={{ color: accentColor }}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
