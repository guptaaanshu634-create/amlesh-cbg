import React, { useState } from 'react';
import {
  AlertTriangle,
  Bus,
  ChevronRight,
  Clock,
  LocateFixed,
  MapPin,
  Megaphone,
  Navigation,
  Search,
  Sparkles,
} from 'lucide-react';
import { NEARBY_STOPS } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { StatusHeader } from '../components/common/StatusHeader';

export const NearbyStopsScreen: React.FC<{
  onBack: () => void;
  onNotifications: () => void;
  onSelectStop: (stopName: string) => void;
  onTrackLive: () => void;
}> = ({ onBack, onNotifications, onSelectStop, onTrackLive }) => {
  const { user, lang } = useAuth();
  const [query, setQuery] = useState('');

  const stops = NEARBY_STOPS.filter((s) =>
    s.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6">
      <StatusHeader
        title={lang === 'hi' ? 'पास के बस स्टॉप' : 'Nearby Bus Stops'}
        subtitle={`${user.location} · Live GPS Arrivals`}
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-3.5">
        <div className="flex items-center gap-2.5 bg-white border border-[#ECE8F4] rounded-2xl px-3.5 py-2.5 shadow-xs">
          <Search size={16} className="text-[#521C8E]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Patna bus stops..."
            className="w-full text-xs text-[#1A1625] focus:outline-none"
          />
        </div>

        <div className="rounded-2xl bg-[#F5F1FB] border border-[#DDD6FE] p-3.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-white text-[#521C8E] flex items-center justify-center shrink-0">
              <LocateFixed size={18} />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#521C8E]">GPS Location Active</p>
              <p className="text-[11px] text-[#5C5868]">
                Showing BSRTC stops within 3.5 km of {user.location}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onTrackLive}
            className="px-3 py-1.5 rounded-full bg-[#521C8E] text-white text-[11px] font-bold shrink-0"
          >
            Live Map
          </button>
        </div>

        <div className="space-y-3">
          {stops.map((stop, idx) => (
            <div
              key={stop.name}
              className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center shrink-0">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-extrabold text-[#1A1625]">{stop.name}</h2>
                      {idx === 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#16A34A] text-[10px] font-bold">
                          Nearest
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#7A7588] mt-0.5">
                      {stop.distance} away · {stop.buses}
                    </p>
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-xl bg-[#ECFDF5] text-[#16A34A] text-xs font-bold tabular-nums shrink-0">
                  {stop.nextEta}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 mt-3 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={onTrackLive}
                  className="py-2 rounded-full border border-[#521C8E] text-[#521C8E] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#F5F1FB]"
                >
                  <Navigation size={13} />
                  <span>Track Buses</span>
                </button>
                <button
                  type="button"
                  onClick={() => onSelectStop(stop.name)}
                  className="py-2 rounded-full bg-[#521C8E] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#3E136D]"
                >
                  <Bus size={13} />
                  <span>Book From Here</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const AnnouncementsScreen: React.FC<{
  onBack: () => void;
  onNotifications: () => void;
  onBookPinkBus: () => void;
  onTrackLive: () => void;
}> = ({ onBack, onNotifications, onBookPinkBus, onTrackLive }) => {
  const { lang } = useAuth();

  const advisories = [
    {
      id: 'adv-1',
      badge: 'Live Traffic',
      badgeColor: 'bg-amber-50 text-amber-700',
      title:
        lang === 'hi'
          ? 'गांधी मैदान के पास भारी ट्रैफ़िक'
          : 'Heavy Traffic near Gandhi Maidan',
      body: 'Buses via Dakbungalow & Gandhi Maidan may run 5–10 mins behind schedule between 1:00 PM and 6:00 PM.',
      time: 'Updated 10 mins ago',
      cta: 'Track Live Bus',
      onCta: onTrackLive,
    },
    {
      id: 'adv-2',
      badge: 'Pink Bus',
      badgeColor: 'bg-[#FDF2F8] text-[#F03881]',
      title: 'New Women-Only Pink Bus Trips on Bailey Road',
      body: 'BSRTC has added 6 extra AC Pink Bus departures connecting Danapur, Bailey Road, Mithapur, and Gandhi Maidan.',
      time: 'Today · Service Update',
      cta: 'Explore Pink Bus',
      onCta: onBookPinkBus,
    },
    {
      id: 'adv-3',
      badge: 'Interstate',
      badgeColor: 'bg-[#F5F1FB] text-[#521C8E]',
      title: 'Patna ↔ Anand Vihar ISBT AC Express Discount',
      body: 'Apply coupon SAVE50 at checkout for ₹50 instant off on BSRTC Express & Pink Bus interstate coaches.',
      time: 'Valid till 30 June 2026',
      cta: null,
      onCta: undefined,
    },
  ];

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6">
      <StatusHeader
        title={lang === 'hi' ? 'BSRTC सूचनाएँ' : 'BSRTC Announcements'}
        subtitle="Route alerts & service advisories"
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-3.5">
        <div className="rounded-3xl bg-[#521C8E] text-white p-4 flex items-center gap-3 shadow-md">
          <div className="w-12 h-12 rounded-2xl bg-white text-[#521C8E] flex items-center justify-center shrink-0">
            <Megaphone size={24} />
          </div>
          <div>
            <p className="text-sm font-extrabold">Patna Control Room Feed</p>
            <p className="text-xs text-white/85 mt-0.5">
              Verified operational updates from BSRTC Bihar
            </p>
          </div>
        </div>

        {advisories.map((adv) => (
          <div
            key={adv.id}
            className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs space-y-2.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${adv.badgeColor}`}>
                {adv.badge}
              </span>
              <span className="text-[10px] text-[#8A8696] flex items-center gap-1">
                <Clock size={11} />
                {adv.time}
              </span>
            </div>
            <h2 className="text-sm font-extrabold text-[#1A1625] flex items-start gap-2">
              {adv.id === 'adv-1' ? (
                <AlertTriangle size={16} className="text-amber-500 shrink-0 mt-0.5" />
              ) : (
                <Sparkles size={16} className="text-[#521C8E] shrink-0 mt-0.5" />
              )}
              <span>{adv.title}</span>
            </h2>
            <p className="text-xs text-[#5C5868] leading-relaxed">{adv.body}</p>
            {adv.cta && adv.onCta && (
              <button
                type="button"
                onClick={adv.onCta}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#521C8E] hover:underline pt-1"
              >
                <span>{adv.cta}</span>
                <ChevronRight size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
