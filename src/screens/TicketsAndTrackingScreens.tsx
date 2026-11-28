import React, { useState } from 'react';
import {
  Bell,
  Bus,
  ChevronLeft,
  Clock,
  Layers,
  LocateFixed,
  Navigation,
  RefreshCw,
  RotateCcw,
  Route,
  Search,
  Share2,
  Star,
  Ticket,
  AlertCircle,
} from 'lucide-react';
import { ActiveTicket, HistoryTicket } from '../types/bus';
import {
  CitySkylineSvg,
  PatnaInteractiveMap,
  PinkCoachSvg,
  PurpleYellowCoachSvg,
  QrCodeMatrix,
} from '../components/common/BusArtwork';
import { StatusHeader } from '../components/common/StatusHeader';

/* ─────────────────────────── MY TICKETS ─────────────────────────── */
export const MyTicketsScreen: React.FC<{
  activeTickets: ActiveTicket[];
  historyTickets: HistoryTicket[];
  onNotifications: () => void;
  onTrackTicket: (ticket: ActiveTicket) => void;
  onViewTicket: (ticket: ActiveTicket) => void;
  onOpenFeedback: (ticket: HistoryTicket) => void;
}> = ({
  activeTickets,
  historyTickets,
  onNotifications,
  onTrackTicket,
  onViewTicket,
  onOpenFeedback,
}) => {
  const [tab, setTab] = useState<'active' | 'history'>('active');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const filteredActive = activeTickets.filter(
    (t) =>
      t.busName.toLowerCase().includes(query.toLowerCase()) ||
      t.ticketId.toLowerCase().includes(query.toLowerCase()) ||
      t.to.toLowerCase().includes(query.toLowerCase()),
  );

  const filteredHistory = historyTickets.filter(
    (t) =>
      t.busName.toLowerCase().includes(query.toLowerCase()) ||
      t.ticketId.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6">
      <header className="bg-white px-4 pt-4 pb-3 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-[#1A1625]">My Tickets</h1>
          <p className="text-xs text-[#7A7588]">Manage your active and previous journeys</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onNotifications}
            aria-label="Notifications"
            className="relative w-9 h-9 rounded-full bg-white border border-[#ECE8F4] flex items-center justify-center text-[#1A1625]"
          >
            <Bell size={17} />
            <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#521C8E]" />
          </button>
          <button
            type="button"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search tickets"
            className="w-9 h-9 rounded-full bg-white border border-[#ECE8F4] flex items-center justify-center text-[#1A1625]"
          >
            <Search size={17} />
          </button>
        </div>
      </header>

      {searchOpen && (
        <div className="px-4 pt-2 bg-white pb-3">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by Ticket ID, bus, or stop..."
            className="w-full px-3.5 py-2 rounded-xl border border-[#E5DFF3] text-xs focus:outline-none focus:border-[#521C8E]"
          />
        </div>
      )}

      {/* Segmented Switcher */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-2xl p-1 border border-[#ECE8F4] grid grid-cols-2">
          <button
            type="button"
            onClick={() => setTab('active')}
            className={`py-2.5 rounded-xl text-xs font-bold transition-colors ${
              tab === 'active' ? 'bg-[#521C8E] text-white' : 'text-[#521C8E]'
            }`}
          >
            Active
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`py-2.5 rounded-xl text-xs font-bold transition-colors ${
              tab === 'history' ? 'bg-[#521C8E] text-white' : 'text-[#521C8E]'
            }`}
          >
            History
          </button>
        </div>
      </div>

      <div className="px-4 mt-4 space-y-3.5">
        {tab === 'active' ? (
          <>
            {filteredActive.length === 0 ? (
              <div className="bg-white rounded-3xl p-6 text-center border border-[#ECE8F4]">
                <p className="text-sm font-bold text-[#1A1625]">No active tickets</p>
                <p className="text-xs text-[#7A7588] mt-1">
                  Book a Local or Interstate BSRTC bus from Home to view your QR ticket here.
                </p>
              </div>
            ) : (
              filteredActive.map((t) => (
                <div
                  key={t.id}
                  className="bg-white rounded-3xl p-4 border border-[#ECE8F4] border-l-4 border-l-[#521C8E] shadow-xs"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#16A34A] text-[10px] font-bold">
                      • {t.status}
                    </span>
                    <span className="text-[11px] text-[#7A7588] font-mono">
                      Ticket ID: {t.ticketId}
                    </span>
                  </div>

                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h2 className="text-base font-extrabold text-[#1A1625]">{t.busName}</h2>
                      <p className="text-xs text-[#7A7588] flex items-center gap-1 mt-0.5 tabular-nums">
                        <Bus size={13} className="text-[#521C8E]" />
                        <span>{t.busNumber}</span>
                      </p>
                      <p className="text-xs font-semibold text-[#1A1625] mt-2">
                        📍 {t.from} <span className="text-[#521C8E]">→</span> {t.to}
                      </p>
                      {(t.seats?.length || t.seat) && (
                        <p className="text-[11px] font-bold text-[#521C8E] mt-1">
                          Seats: {t.seats?.join(', ') || t.seat}
                        </p>
                      )}
                    </div>
                    <div className="p-1.5 rounded-xl border border-[#ECE8F4] bg-white shrink-0">
                      <QrCodeMatrix seed={t.ticketId} size={68} />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-3 mt-3 border-t border-dashed border-slate-200 text-xs">
                    <div>
                      <p className="text-[10px] text-[#8A8696]">Journey Time</p>
                      <p className="font-bold text-[#1A1625] tabular-nums">{t.journeyTime}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#8A8696]">Fare</p>
                      <p className="font-bold text-[#1A1625] tabular-nums">₹{t.fare}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[#8A8696]">Passenger</p>
                      <p className="font-bold text-[#1A1625] truncate">{t.passengerName}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mt-3">
                    <button
                      type="button"
                      onClick={() => onTrackTicket(t)}
                      className="py-2 rounded-full border border-[#521C8E] text-[#521C8E] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#F5F1FB]"
                    >
                      <Route size={14} />
                      <span>Track Bus</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewTicket(t)}
                      className="py-2 rounded-full bg-[#521C8E] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#3E136D]"
                    >
                      <Ticket size={14} />
                      <span>View Ticket</span>
                    </button>
                  </div>
                </div>
              ))
            )}
            <p className="text-sm font-bold text-[#1A1625] pt-1">Recent Trips</p>
          </>
        ) : (
          filteredHistory.map((h) => (
            <div
              key={h.id}
              className="bg-white rounded-3xl p-4 border border-[#ECE8F4] border-l-4 border-l-[#521C8E] shadow-xs relative overflow-hidden"
            >
              <div className="flex items-center justify-between mb-2">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                    h.status === 'Cancelled'
                      ? 'bg-red-50 text-[#DC2626]'
                      : 'bg-[#ECFDF5] text-[#16A34A]'
                  }`}
                >
                  • {h.status}
                </span>
                <span className="text-[11px] text-[#7A7588] tabular-nums">{h.dateTime}</span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-16 h-14 rounded-2xl bg-[#F8F7FC] flex items-center justify-center shrink-0">
                  <PurpleYellowCoachSvg className="w-16 h-12" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-extrabold text-[#1A1625]">{h.busName}</h3>
                  <p className="text-[11px] text-[#7A7588] tabular-nums">{h.busNumber}</p>
                  <p className="text-xs font-semibold text-[#1A1625] mt-1 truncate">
                    📍 {h.from} <span className="text-[#521C8E]">→</span> {h.to}
                  </p>
                </div>
                {h.status === 'Cancelled' && (
                  <span className="px-2.5 py-1 rounded-full border-2 border-[#DC2626] text-[#DC2626] text-[10px] font-black -rotate-12 uppercase">
                    CANCELLED
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 pt-3 mt-3 border-t border-dashed border-slate-200 text-xs">
                <div>
                  <p className="text-[10px] text-[#8A8696]">Duration</p>
                  <p className="font-bold text-[#1A1625]">{h.duration}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#8A8696]">Ticket ID</p>
                  <p className="font-bold text-[#1A1625] font-mono">{h.ticketId}</p>
                </div>
                <div>
                  <p className="text-[10px] text-[#8A8696]">Payment Status</p>
                  <p
                    className={`font-bold ${
                      h.paymentStatus === 'Paid' ? 'text-[#16A34A]' : 'text-[#DC2626]'
                    }`}
                  >
                    {h.paymentStatus}
                  </p>
                </div>
              </div>

              {h.status === 'Completed' && !h.feedbackSubmitted && (
                <div className="mt-3 bg-[#F5F1FB] rounded-2xl p-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#1A1625]">How was your journey ?</p>
                    <p className="text-[10px] text-[#7A7588]">Share your travel experience</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenFeedback(h)}
                    className="px-3 py-1.5 rounded-full border border-[#521C8E] bg-white text-[#521C8E] text-xs font-bold flex items-center gap-1 shrink-0 hover:bg-[#521C8E] hover:text-white transition-colors"
                  >
                    <Star size={12} />
                    <span>Rate Journey</span>
                  </button>
                </div>
              )}

              {h.feedbackSubmitted && (
                <div className="mt-3 bg-[#ECFDF5] rounded-2xl p-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#16A34A]">Feedback Submitted</p>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          size={12}
                          className={
                            s <= (h.rating || 5)
                              ? 'fill-[#FACC15] text-[#FACC15]'
                              : 'text-slate-300'
                          }
                        />
                      ))}
                    </div>
                  </div>
                  <span className="px-3 py-1.5 rounded-full bg-[#16A34A] text-white text-xs font-bold">
                    ★ Thank You !
                  </span>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

/* ─────────────────────────── TRACK BUS ENTRY ─────────────────────────── */
export const TrackBusEntryScreen: React.FC<{
  activeTickets?: ActiveTicket[];
  onBack: () => void;
  onNotifications: () => void;
  onTrackById: (ticketId: string) => void;
}> = ({ activeTickets = [], onBack, onNotifications, onTrackById }) => {
  const [ticketId, setTicketId] = useState(activeTickets[0]?.ticketId || 'TK8912354');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleTrack = () => {
    const cleaned = ticketId.trim();
    if (!cleaned || cleaned.length < 4) {
      setErrorMsg('Please enter a valid Ticket ID (e.g. TK8912354)');
      return;
    }
    setErrorMsg(null);
    onTrackById(cleaned);
  };

  return (
    <div className="min-h-full bg-white flex flex-col justify-between">
      <div>
        <StatusHeader
          title="Track Bus"
          subtitle="Enter your Ticket ID to track your bus"
          onBack={onBack}
          onNotifications={onNotifications}
        />

        <div className="px-4 mt-4">
          <div className="bg-white rounded-3xl p-5 border border-[#ECE8F4] shadow-[0_8px_28px_rgba(82,28,142,0.08)] text-center">
            <div className="w-12 h-12 rounded-2xl bg-[#F5F1FB] text-[#521C8E] mx-auto mb-3 flex items-center justify-center">
              <Ticket size={24} />
            </div>
            <h2 className="text-base font-extrabold text-[#521C8E]">Enter Ticket ID</h2>
            <p className="text-xs text-[#7A7588] mt-1 mb-4">
              Enter your Bus Ticket ID to track your bus in real-time
            </p>

            <div className="flex items-center gap-2 border border-[#E5DFF3] rounded-xl px-3 py-2.5 mb-2 focus-within:border-[#521C8E]">
              <Ticket size={17} className="text-[#8A8696]" />
              <input
                type="text"
                value={ticketId}
                onChange={(e) => {
                  setTicketId(e.target.value);
                  setErrorMsg(null);
                }}
                onKeyDown={(e) => e.key === 'Enter' && handleTrack()}
                placeholder="Enter Ticket ID"
                className="w-full text-sm text-[#1A1625] font-mono focus:outline-none"
              />
            </div>

            {errorMsg && (
              <p className="text-[11px] text-[#DC2626] font-medium mb-2 text-left">{errorMsg}</p>
            )}

            {activeTickets.length > 0 && (
              <div className="flex flex-wrap items-center justify-center gap-1.5 mb-4 mt-2">
                {activeTickets.slice(0, 3).map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTicketId(t.ticketId);
                      setErrorMsg(null);
                    }}
                    className={`px-2.5 py-1 rounded-full text-[10px] font-bold font-mono border transition-colors ${
                      ticketId === t.ticketId
                        ? 'bg-[#521C8E] text-white border-[#521C8E]'
                        : 'bg-[#FAF8FE] text-[#521C8E] border-[#E5DFF3]'
                    }`}
                  >
                    {t.ticketId}
                  </button>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={handleTrack}
              className="w-full py-3 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md"
            >
              <Bus size={17} />
              <span>Track Bus</span>
            </button>
          </div>

          <div className="mt-4 bg-[#F5F1FB] rounded-2xl p-3 flex items-center gap-2.5 text-xs text-[#5C5868]">
            <AlertCircle size={16} className="text-[#521C8E] shrink-0" />
            <span>You can find Ticket ID on your QR ticket.</span>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <CitySkylineSvg />
      </div>
    </div>
  );
};

/* ─────────────────────────── LIVE BUS TRACKING ─────────────────────────── */
export const LiveTrackingScreen: React.FC<{
  busName?: string;
  busNumber?: string;
  fromStop?: string;
  toStop?: string;
  fare?: number;
  isPink?: boolean;
  onBack: () => void;
  onNotifications: () => void;
  onBookTicket: () => void;
  onShareLocation?: (summary: string) => void;
}> = ({
  busName = 'BSRTC Express',
  busNumber = 'BR01PA4587',
  fromStop = 'Patna Junction',
  toStop = 'Gandhi Maidan',
  fare = 35,
  isPink = false,
  onBack,
  onNotifications,
  onBookTicket,
  onShareLocation,
}) => {
  const [compactMode, setCompactMode] = useState(false);
  const [alertSet, setAlertSet] = useState(false);
  const [lastRefreshed, setLastRefreshed] = useState('Just now');
  const [refreshing, setRefreshing] = useState(false);
  const [speedKmh, setSpeedKmh] = useState(32);
  const [etaMins, setEtaMins] = useState(6);
  const [distanceKm, setDistanceKm] = useState('1.4 Km');

  React.useEffect(() => {
    const id = setInterval(() => {
      setSpeedKmh((prev) => (prev >= 34 ? 31 : prev + 1));
    }, 3000);
    return () => clearInterval(id);
  }, []);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      setLastRefreshed('Synced now');
      setEtaMins((e) => (e > 4 ? e - 1 : 6));
      setDistanceKm((d) => (d === '1.4 Km' ? '1.1 Km' : '1.4 Km'));
    }, 550);
  };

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
          <h1 className="text-[17px] font-bold text-[#521C8E]">Live Bus Tracking</h1>
          <p className="text-[11px] text-[#7A7588]">Track your bus in real-time</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleRefresh}
            aria-label="Refresh tracking"
            className="w-9 h-9 rounded-full bg-white border border-[#ECE8F4] flex items-center justify-center text-[#1A1625]"
          >
            <RotateCcw size={16} className={refreshing ? 'animate-spin text-[#521C8E]' : ''} />
          </button>
          <button
            type="button"
            onClick={onNotifications}
            className="relative w-9 h-9 rounded-full bg-white border border-[#ECE8F4] flex items-center justify-center text-[#1A1625]"
          >
            <Bell size={16} />
            <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#521C8E]" />
          </button>
        </div>
      </header>

      {/* Top Bus Telemetry Card */}
      {!compactMode && (
        <div className="px-4 mt-2.5">
          <div className="bg-white rounded-3xl p-3.5 border border-[#ECE8F4] shadow-xs">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3">
                {isPink ? (
                  <PinkCoachSvg className="w-18 h-12 shrink-0" />
                ) : (
                  <PurpleYellowCoachSvg className="w-18 h-12 shrink-0" />
                )}
                <div>
                  <h2 className="text-sm font-extrabold text-[#521C8E]">{busName}</h2>
                  <p className="text-[11px] text-[#7A7588] tabular-nums">{busNumber}</p>
                  <span className="inline-block mt-1 px-2 py-0.5 rounded bg-amber-50 text-amber-700 text-[10px] font-semibold">
                    AC Seater
                  </span>
                </div>
              </div>
              <div className="text-right">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#16A34A] text-[10px] font-bold">
                  • Running On Time
                </span>
                <p className="text-[11px] text-[#5C5868] mt-1.5 tabular-nums">
                  Speed <strong>{speedKmh} km/h</strong>
                </p>
              </div>
            </div>

            <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1A1625]">
                📍 {fromStop} <span className="text-[#521C8E]">→</span> {toStop}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between text-[11px] text-[#7A7588]">
              <span className="flex items-center gap-1">
                <Clock size={12} /> Journey Duration <strong className="text-[#521C8E]">18 min</strong>
              </span>
              <span>
                Fare <strong className="text-[#521C8E] tabular-nums">₹{fare}</strong>
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Route Map */}
      <div className="px-4 mt-3">
        <div
          className={`relative rounded-3xl overflow-hidden border border-[#ECE8F4] shadow-sm ${
            compactMode ? 'h-72' : 'h-56'
          }`}
        >
          <PatnaInteractiveMap variant="tracking" etaMins={etaMins} distanceKm={distanceKm} />

          {/* Map Controls */}
          <div className="absolute right-2.5 bottom-2.5 flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => setCompactMode(!compactMode)}
              title="Toggle map zoom"
              className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-[#521C8E]"
            >
              <LocateFixed size={15} />
            </button>
            <button
              type="button"
              onClick={() => setCompactMode(!compactMode)}
              title="Map layers"
              className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-[#521C8E]"
            >
              <Layers size={15} />
            </button>
            <button
              type="button"
              title="Center GPS"
              className="w-8 h-8 rounded-full bg-white shadow flex items-center justify-center text-[#521C8E]"
            >
              <Navigation size={15} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Live Sheet */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-md">
          <div className="w-10 h-1 bg-slate-300 rounded-full mx-auto mb-3" />

          <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <PurpleYellowCoachSvg className="w-18 h-12 shrink-0" />
              <div>
                <h3 className="text-sm font-extrabold text-[#521C8E]">BSRTC Deluxe</h3>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[11px] text-[#7A7588] tabular-nums">BR01PA4587</span>
                  <span className="px-1.5 py-0.5 rounded bg-amber-50 text-amber-700 text-[9px] font-bold">
                    AC Seater
                  </span>
                </div>
                <p className="text-[11px] text-[#16A34A] font-semibold mt-1">
                  • Low Crowd &nbsp;|&nbsp; 12 Seats Left
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-[#7A7588]">Arriving in</p>
              <p className="text-lg font-extrabold text-[#521C8E] leading-tight tabular-nums">
                {etaMins} mins
              </p>
              <p className="text-[10px] text-[#7A7588] tabular-nums">{distanceKm} away</p>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px] py-3 border-b border-slate-100">
            <div>
              <p className="text-[#521C8E] font-semibold">Current Stop</p>
              <p className="font-bold text-[#1A1625]">Mithapur Bus Stand</p>
              <p className="text-[#7A7588] tabular-nums">2:15 PM</p>
            </div>
            <div className="flex-1 mx-2 flex items-center">
              <span className="w-2 h-2 rounded-full bg-[#521C8E]" />
              <div className="flex-1 border-b border-dashed border-slate-300 mx-1" />
              <Bus size={15} className="text-[#521C8E]" />
            </div>
            <div className="text-right">
              <p className="text-[#521C8E] font-semibold">Next Stop</p>
              <p className="font-bold text-[#1A1625]">Gandhi Maidan</p>
              <p className="text-[#7A7588] tabular-nums">2:21 PM</p>
            </div>
          </div>

          {/* Stop Timeline */}
          <div className="py-3 space-y-3 text-xs">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-2.5">
                <span className="w-4 h-4 rounded-full border-2 border-[#521C8E] flex items-center justify-center mt-0.5">
                  <span className="w-2 h-2 rounded-full bg-[#521C8E]" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#1A1625]">Patna Junction</span>
                    <span className="px-2 py-0.5 rounded bg-[#F5F1FB] text-[#521C8E] text-[10px] font-bold">
                      Current Stop
                    </span>
                  </div>
                  <p className="text-[10px] text-[#16A34A]">Departed at 2:15 PM</p>
                </div>
              </div>
              <span className="font-bold text-[#16A34A] tabular-nums">2:15 PM</span>
            </div>

            <div className="flex items-start justify-between">
              <div className="flex items-start gap-2.5">
                <span className="w-4 h-4 rounded-full border-2 border-[#CBD5E1] mt-0.5" />
                <div>
                  <p className="font-semibold text-[#1A1625]">Mithapur Bus Stand</p>
                  <p className="text-[10px] text-[#8A8696]">Upcoming Stop</p>
                </div>
              </div>
              <span className="text-[#7A7588] tabular-nums">2:21 PM</span>
            </div>

            <div className="flex items-start justify-between">
              <div className="flex items-start gap-2.5">
                <span className="w-4 h-4 rounded-full bg-[#521C8E] text-white flex items-center justify-center text-[9px] mt-0.5">
                  •
                </span>
                <div>
                  <p className="font-semibold text-[#1A1625]">Gandhi Maidan</p>
                  <p className="text-[10px] text-[#8A8696]">Destination</p>
                </div>
              </div>
              <span className="text-[#7A7588] tabular-nums">2:45 PM</span>
            </div>
          </div>

          <div className="bg-[#ECFDF5] rounded-2xl px-3.5 py-2.5 flex items-center justify-between text-xs mb-3">
            <div>
              <p className="font-bold text-[#16A34A]">Live Updates</p>
              <p className="text-[11px] text-[#1A1625]">• Bus is running on time</p>
            </div>
            <span className="text-[10px] text-[#7A7588]">{lastRefreshed}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {compactMode ? (
              <>
                <button
                  type="button"
                  onClick={() => setAlertSet(!alertSet)}
                  className="py-2.5 rounded-full border border-[#521C8E] text-[#521C8E] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#F5F1FB]"
                >
                  <Bell size={14} />
                  <span>{alertSet ? 'Alert Active' : 'Get Alert'}</span>
                </button>
                <button
                  type="button"
                  onClick={onBookTicket}
                  className="py-2.5 rounded-full bg-[#521C8E] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow hover:bg-[#3E136D]"
                >
                  <Ticket size={14} />
                  <span>Book Ticket</span>
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() =>
                    onShareLocation?.(
                      `${busName} (${busNumber}) is ${etaMins} mins from ${toStop} (${distanceKm} away).`,
                    )
                  }
                  className="py-2.5 rounded-full border border-[#521C8E] text-[#521C8E] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#F5F1FB]"
                >
                  <Share2 size={14} />
                  <span>Share Location</span>
                </button>
                <button
                  type="button"
                  onClick={handleRefresh}
                  className="py-2.5 rounded-full bg-[#521C8E] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow hover:bg-[#3E136D]"
                >
                  <RefreshCw size={14} className={refreshing ? 'animate-spin' : ''} />
                  <span>Refresh</span>
                </button>
              </>
            )}
          </div>
          {!compactMode && (
            <button
              type="button"
              onClick={onBookTicket}
              className="w-full mt-2.5 py-2.5 rounded-full border border-[#E5DFF3] bg-[#FAF8FE] text-[#521C8E] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#F5F1FB]"
            >
              <Ticket size={14} />
              <span>Book Ticket on {busName}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
