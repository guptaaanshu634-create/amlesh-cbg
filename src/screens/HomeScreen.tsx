import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpDown,
  Bell,
  Bus,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  HelpCircle,
  Loader2,
  MapPin,
  Megaphone,
  Minus,
  Navigation,
  Plus,
  Search,
  Siren,
  Snowflake,
  Users,
  X,
  Zap,
} from 'lucide-react';
import {
  COPY,
  INTERSTATE_CITIES,
  INTERSTATE_DATES,
  LOCAL_STOPS,
} from '../data/mockData';
import {
  BookingMode,
  BusFilterType,
  Language,
  ScreenRoute,
  TripType,
} from '../types/bus';
import {
  BSRTCLogoIcon,
  PatnaInteractiveMap,
  PinkCoachSvg,
  PurpleYellowCoachSvg,
} from '../components/common/BusArtwork';
import { InAppOverlay } from '../components/common/InAppOverlay';
import { HorizontalScrollStrip } from '../components/common/HorizontalScrollStrip';
import { useAuth } from '../context/AuthContext';

interface HomeScreenProps {
  lang: Language;
  onToggleLang: () => void;
  mode: BookingMode;
  onChangeMode: (m: BookingMode) => void;
  localFrom: string;
  localTo: string;
  onChangeLocalFrom: (val: string) => void;
  onChangeLocalTo: (val: string) => void;
  onSwapLocal: () => void;
  interstateFrom: string;
  interstateTo: string;
  onChangeInterstateFrom: (val: string) => void;
  onChangeInterstateTo: (val: string) => void;
  onSwapInterstate: () => void;
  journeyDate: string;
  onChangeJourneyDate: (d: string) => void;
  passengerCount: number;
  onChangePassengerCount: (count: number) => void;
  tripType: TripType;
  onChangeTripType: (t: TripType) => void;
  activeFilter: BusFilterType;
  onSelectFilter: (f: BusFilterType) => void;
  onSearchBuses: (filterOverride?: BusFilterType) => void;
  onNavigate: (s: ScreenRoute) => void;
  onOpenNearbyStops: () => void;
  onOpenSos: () => void;
  onTrackMapBus: (busId: string) => void;
  unreadNotificationsCount?: number;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  lang: propLang,
  onToggleLang,
  mode,
  onChangeMode,
  localFrom,
  localTo,
  onChangeLocalFrom,
  onChangeLocalTo,
  onSwapLocal,
  interstateFrom,
  interstateTo,
  onChangeInterstateFrom,
  onChangeInterstateTo,
  onSwapInterstate,
  journeyDate,
  onChangeJourneyDate,
  passengerCount,
  onChangePassengerCount,
  tripType,
  onChangeTripType,
  activeFilter,
  onSelectFilter,
  onSearchBuses,
  onNavigate,
  onOpenNearbyStops,
  onOpenSos,
  onTrackMapBus,
  unreadNotificationsCount = 2,
}) => {
  const { user, lang: authLang, toggleLang } = useAuth();
  const lang = propLang ?? authLang;
  const t = COPY[lang];
  const [pickerModal, setPickerModal] = useState<
    'local-from' | 'local-to' | 'inter-from' | 'inter-to' | 'date' | 'passengers' | null
  >(null);
  const [searching, setSearching] = useState(false);

  const initials =
    user.name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'RK';

  const handleToggleLanguage = () => {
    toggleLang();
    onToggleLang?.();
  };

  const handleFindClick = (override?: BusFilterType) => {
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
      onSearchBuses(override);
    }, 450);
  };

  const dateOptions = [
    'Today, 12 June 2026',
    ...INTERSTATE_DATES.map((d) => `${d.day}, ${d.fullDate}`),
  ];

  return (
    <div className="bg-[#F9F8FC] min-h-full w-full overflow-x-hidden pb-6 relative">
      {/* Top Greeting Header */}
      <header className="bg-white px-4 pt-3 pb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="shrink-0">
            <BSRTCLogoIcon size={38} />
          </div>
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#7A7588] truncate">{t.greeting}</p>
            <div className="flex items-center gap-1 text-xs font-bold text-[#1A1625]">
              <MapPin size={13} className="text-[#521C8E] shrink-0" />
              <span className="truncate">{lang === 'hi' ? user.locationHi : user.location || t.location}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggleLanguage}
            className="flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold text-[#5C5868] hover:bg-[#F5F1FB] transition-colors"
            title="Switch English / Hindi"
          >
            <span className="text-[11px] font-bold text-[#521C8E]">अ/A</span>
            <span>{t.langLabel}</span>
            <ChevronRight size={13} />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('notifications')}
            aria-label="Notifications"
            className="relative w-9 h-9 rounded-full bg-white border border-[#ECE8F4] flex items-center justify-center text-[#1A1625] hover:bg-[#F5F1FB]"
          >
            <Bell size={17} />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#521C8E]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            aria-label="Profile"
            className="w-9 h-9 rounded-full bg-gradient-to-br from-[#FDBA74] to-[#FB7185] border-2 border-white shadow flex items-center justify-center text-white text-xs font-bold"
          >
            {initials}
          </button>
        </div>
      </header>

      {/* Live Patna Map Section */}
      <div className="relative h-56 w-full border-y border-[#E5DFF3]">
        <PatnaInteractiveMap lang={lang} variant="home" onSelectBus={onTrackMapBus} />
      </div>

      {/* Floating Search Card overlapping map */}
      <div className="px-4 -mt-9 relative z-20">
        <div className="bg-white rounded-3xl p-4 shadow-[0_14px_34px_rgba(82,28,142,0.1)] border border-[#EFEAF8]">
          {/* Mode Switcher: Local Bus | Interstate */}
          <div className="grid grid-cols-2 bg-[#F4F2F8] p-1 rounded-full mb-3.5">
            <button
              type="button"
              onClick={() => onChangeMode('local')}
              className={`py-2 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                mode === 'local'
                  ? 'bg-white text-[#521C8E] shadow-sm'
                  : 'text-[#5C5868] hover:text-[#1A1625]'
              }`}
            >
              <Bus size={15} />
              <span>{t.localBus}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('interstate')}
              className={`py-2 px-3 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all whitespace-nowrap ${
                mode === 'interstate'
                  ? 'bg-white text-[#521C8E] shadow-sm'
                  : 'text-[#5C5868] hover:text-[#1A1625]'
              }`}
            >
              <Navigation size={15} />
              <span>{t.interstate}</span>
            </button>
          </div>

          {mode === 'local' ? (
            <>
              <div className="relative space-y-2.5 mb-3">
                <button
                  type="button"
                  onClick={() => setPickerModal('local-from')}
                  className="w-full text-left flex items-start gap-2.5 border-b border-slate-100 pb-2.5 hover:bg-[#FAF8FE] rounded-lg px-1 transition-colors"
                >
                  <div className="flex flex-col items-center mt-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#521C8E]" />
                    <span className="w-px h-7 border-l border-dashed border-[#521C8E]/50 my-0.5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-[#8A8696]">{t.from}</p>
                    <p className="text-sm font-semibold text-[#1A1625] truncate">{localFrom}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPickerModal('local-to')}
                  className="w-full text-left flex items-start gap-2.5 border-b border-slate-100 pb-2.5 hover:bg-[#FAF8FE] rounded-lg px-1 transition-colors"
                >
                  <div className="mt-1 shrink-0 text-[#521C8E]">
                    <MapPin size={15} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] text-[#8A8696]">{t.to}</p>
                    <p className="text-sm font-semibold text-[#1A1625] truncate">{localTo}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onSwapLocal}
                  aria-label="Swap locations"
                  className="absolute right-1 top-8 w-9 h-9 rounded-full bg-white border border-[#E5DFF3] shadow-sm flex items-center justify-center text-[#521C8E] hover:bg-[#F5F1FB] active:rotate-180 transition-transform"
                >
                  <ArrowUpDown size={16} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPickerModal('date')}
                className="w-full flex items-center justify-between py-2 mb-3 hover:bg-[#FAF8FE] rounded-xl px-1 transition-colors text-left"
              >
                <div className="flex items-center gap-2.5">
                  <Calendar size={17} className="text-[#521C8E]" />
                  <div>
                    <p className="text-[11px] text-[#8A8696]">{t.journeyDate}</p>
                    <p className="text-xs font-semibold text-[#1A1625]">
                      {lang === 'hi' && journeyDate === 'Today, 12 June 2026'
                        ? 'आज, 12 जून 2026'
                        : journeyDate}
                    </p>
                  </div>
                </div>
                <ChevronDown size={16} className="text-[#5C5868]" />
              </button>

              <button
                type="button"
                disabled={searching}
                onClick={() => handleFindClick()}
                className="w-full py-3 rounded-full bg-[#521C8E] hover:bg-[#3E136D] disabled:opacity-80 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                {searching ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Search size={17} />
                )}
                <span>{searching ? 'Searching BSRTC buses...' : t.findNearby}</span>
              </button>
            </>
          ) : (
            <>
              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-slate-100 pb-3 mb-3">
                <button
                  type="button"
                  onClick={() => setPickerModal('inter-from')}
                  className="flex items-center gap-2 min-w-0 text-left hover:bg-[#FAF8FE] rounded-lg p-1 transition-colors"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-[#521C8E] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#8A8696]">{t.from}</p>
                    <p className="text-xs font-bold text-[#1A1625] truncate">{interstateFrom}</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={onSwapInterstate}
                  aria-label="Swap interstate cities"
                  className="w-8 h-8 rounded-full bg-[#F5F1FB] flex items-center justify-center text-[#521C8E] active:rotate-180 transition-transform"
                >
                  <ArrowUpDown size={14} />
                </button>

                <button
                  type="button"
                  onClick={() => setPickerModal('inter-to')}
                  className="flex items-center gap-2 min-w-0 text-left hover:bg-[#FAF8FE] rounded-lg p-1 transition-colors"
                >
                  <MapPin size={15} className="text-[#521C8E] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] text-[#8A8696]">{t.to}</p>
                    <p className="text-xs font-bold text-[#1A1625] truncate">{interstateTo}</p>
                  </div>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 border-b border-slate-100 pb-3 mb-3">
                <button
                  type="button"
                  onClick={() => setPickerModal('date')}
                  className="flex items-center justify-between gap-1 text-left hover:bg-[#FAF8FE] rounded-lg p-1 transition-colors"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Calendar size={16} className="text-[#521C8E] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-[#8A8696]">{t.journeyDate}</p>
                      <p className="text-[11px] font-semibold text-[#1A1625] truncate">
                        {journeyDate}
                      </p>
                    </div>
                  </div>
                  <ChevronDown size={14} className="text-[#5C5868] shrink-0" />
                </button>

                <button
                  type="button"
                  onClick={() => setPickerModal('passengers')}
                  className="flex items-center gap-2 text-left hover:bg-[#FAF8FE] rounded-lg p-1 transition-colors"
                >
                  <Users size={16} className="text-[#521C8E] shrink-0" />
                  <div>
                    <p className="text-[10px] text-[#8A8696]">{t.passengers}</p>
                    <p className="text-[11px] font-semibold text-[#1A1625] tabular-nums">
                      {passengerCount} {passengerCount > 1 ? 'Passengers' : 'Passenger'}
                    </p>
                  </div>
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="text-[11px] text-[#5C5868] font-medium shrink-0">{t.tripType}</span>
                <HorizontalScrollStrip className="flex-1 flex items-center gap-1.5">
                  {(
                    [
                      { key: 'one-way', label: t.oneWay },
                      { key: 'round-trip', label: t.roundTrip },
                      { key: 'multi-city', label: t.multiCity },
                    ] as const
                  ).map((item) => {
                    const active = tripType === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => onChangeTripType(item.key)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1 whitespace-nowrap shrink-0 border transition-colors ${
                          active
                            ? 'bg-[#521C8E] text-white border-[#521C8E]'
                            : 'bg-white text-[#5C5868] border-[#E5DFF3]'
                        }`}
                      >
                        <span>{item.label}</span>
                        {active && <Check size={11} />}
                      </button>
                    );
                  })}
                </HorizontalScrollStrip>
              </div>

              <button
                type="button"
                disabled={searching}
                onClick={() => handleFindClick()}
                className="w-full py-3 rounded-full bg-[#521C8E] hover:bg-[#3E136D] disabled:opacity-80 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-md transition-colors"
              >
                {searching ? (
                  <Loader2 size={17} className="animate-spin" />
                ) : (
                  <Search size={17} />
                )}
                <span>{searching ? 'Searching coaches...' : t.findInterstate}</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Category Filter Strip */}
      <HorizontalScrollStrip className="px-4 mt-3.5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            onSelectFilter('all');
            handleFindClick('all');
          }}
          className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border whitespace-nowrap shrink-0 transition-colors ${
            activeFilter === 'all'
              ? 'bg-[#521C8E] text-white border-[#521C8E]'
              : 'bg-white text-[#1A1625] border-[#ECE8F4]'
          }`}
        >
          <Bus size={14} />
          <span>{t.allBuses}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectFilter('pink');
            handleFindClick('pink');
          }}
          className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border whitespace-nowrap shrink-0 transition-colors ${
            activeFilter === 'pink'
              ? 'bg-[#F03881] text-white border-[#F03881]'
              : 'border-[#F9A8D4] bg-[#FDF2F8] text-[#DB2777]'
          }`}
        >
          <span>🌸</span>
          <span>{t.pinkBus}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectFilter('ac');
            handleFindClick('ac');
          }}
          className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border whitespace-nowrap shrink-0 transition-colors ${
            activeFilter === 'ac'
              ? 'bg-[#521C8E] text-white border-[#521C8E]'
              : 'border-[#ECE8F4] bg-white text-[#1A1625]'
          }`}
        >
          <Snowflake size={14} className={activeFilter === 'ac' ? 'text-white' : 'text-[#521C8E]'} />
          <span>{t.acBus}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onSelectFilter('express');
            handleFindClick('express');
          }}
          className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border whitespace-nowrap shrink-0 transition-colors ${
            activeFilter === 'express'
              ? 'bg-[#521C8E] text-white border-[#521C8E]'
              : 'border-[#ECE8F4] bg-white text-[#1A1625]'
          }`}
        >
          <Zap size={14} className={activeFilter === 'express' ? 'text-white' : 'text-[#521C8E]'} />
          <span>{t.express}</span>
        </button>
        <div className="w-2 shrink-0" aria-hidden="true" />
      </HorizontalScrollStrip>

      {/* Pink Bus Service Banner */}
      <div className="px-4 mt-3.5">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FFF5F9] via-[#FCE7F3] to-[#FBCFE8] border border-[#F9A8D4]/60 p-3.5 flex items-center justify-between gap-2 shadow-xs">
          <div className="z-10 flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-0.5">
              <span className="text-sm">🌸</span>
              <h2 className="text-[15px] font-extrabold text-[#F03881] truncate">{t.pinkTitle}</h2>
            </div>
            <p className="text-[11px] font-bold text-[#1A1625]">{t.pinkSub}</p>
            <p className="text-[10px] text-[#5C5868] mb-2">{t.pinkDesc}</p>

            <div className="grid grid-cols-2 gap-x-2 gap-y-1 bg-white/80 rounded-xl p-2 mb-2.5 text-[10px] text-[#1A1625] font-medium">
              {t.pinkFeatures.map((feat) => (
                <div key={feat} className="flex items-center gap-1 truncate">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#FCE7F3] text-[#F03881] flex items-center justify-center text-[9px] shrink-0">
                    ✓
                  </span>
                  <span className="truncate">{feat}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                onSelectFilter('pink');
                handleFindClick('pink');
              }}
              className="px-4 py-1.5 rounded-full bg-[#F03881] hover:bg-[#DB2777] text-white text-[11px] font-bold inline-flex items-center gap-2 shadow-sm"
            >
              <span>{t.findPink}</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="shrink-0 -mr-2">
            <PinkCoachSvg className="w-32 h-24" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-4">
        <h3 className="text-base font-bold text-[#1A1625] mb-2.5">{t.quickActions}</h3>
        <div className="grid grid-cols-5 gap-2">
          {[
            {
              label: t.qaTracking,
              icon: <Navigation size={20} />,
              onClick: () => onNavigate('live-tracking'),
            },
            {
              label: t.qaStops,
              icon: <MapPin size={20} />,
              onClick: onOpenNearbyStops,
            },
            {
              label: t.qaPass,
              icon: <CreditCard size={20} />,
              onClick: () => onNavigate('e-pass'),
            },
            {
              label: t.qaSupport,
              icon: <HelpCircle size={20} />,
              onClick: () => onNavigate('help-support'),
            },
            {
              label: t.qaSos,
              icon: <Siren size={20} />,
              onClick: onOpenSos,
            },
          ].map((qa) => (
            <button
              key={qa.label}
              type="button"
              onClick={qa.onClick}
              className="bg-white rounded-2xl py-2.5 px-1 border border-[#ECE8F4] shadow-xs flex flex-col items-center justify-center gap-1.5 hover:bg-[#F5F1FB] transition-colors"
            >
              <div className="w-9 h-9 rounded-full bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center">
                {qa.icon}
              </div>
              <span className="text-[10px] font-semibold text-[#1A1625] text-center leading-tight line-clamp-1">
                {qa.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Live Bus Tracking Promo Card */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-2xl p-3.5 border border-[#ECE8F4] shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-extrabold text-[#1A1625]">{t.liveBusTracking}</h3>
              <span className="px-2 py-0.5 rounded-full bg-[#F5F1FB] text-[#521C8E] text-[10px] font-bold">
                • {t.liveTag}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('live-tracking')}
              className="text-xs font-bold text-[#1A1625] hover:text-[#521C8E] flex items-center gap-0.5"
            >
              <span>{t.trackNow}</span>
              <ChevronRight size={14} />
            </button>
          </div>
          <div className="flex items-center justify-between gap-3">
            <p className="text-xs text-[#7A7588] leading-relaxed flex-1">{t.liveTrackDesc}</p>
            <div className="shrink-0 flex items-center gap-1">
              <MapPin size={22} className="text-[#7C3AED] fill-[#7C3AED]/20" />
              <PurpleYellowCoachSvg className="w-24 h-14" />
            </div>
          </div>
        </div>
      </div>

      {/* Announcements Banner */}
      <div className="px-4 mt-3.5">
        <button
          type="button"
          onClick={() => onNavigate('announcements')}
          className="w-full text-left rounded-2xl bg-[#521C8E] hover:bg-[#46167B] text-white p-3.5 flex items-center gap-3 shadow-md transition-colors"
        >
          <div className="w-12 h-12 rounded-xl bg-white text-[#521C8E] flex items-center justify-center shrink-0">
            <Megaphone size={24} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-0.5">
              <h3 className="text-sm font-bold">{t.announcements}</h3>
              <span className="px-2 py-0.5 rounded-full bg-white/20 text-[10px] font-semibold">
                {t.newTag}
              </span>
            </div>
            <p className="text-xs text-white/90 leading-snug">{t.announcementBody}</p>
          </div>
          <ChevronRight size={16} className="text-white/80 shrink-0" />
        </button>
      </div>

      {/* Interactive Picker Bottom Sheet */}
      <InAppOverlay open={pickerModal !== null} onClose={() => setPickerModal(null)} variant="sheet">
        <div className="bg-white rounded-t-3xl w-full p-5 pb-7 shadow-2xl">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-extrabold text-[#521C8E]">
                {pickerModal === 'local-from' && 'Select Boarding Stop'}
                {pickerModal === 'local-to' && 'Select Destination Stop'}
                {pickerModal === 'inter-from' && 'Select Origin City'}
                {pickerModal === 'inter-to' && 'Select Destination City'}
                {pickerModal === 'date' && 'Select Journey Date'}
                {pickerModal === 'passengers' && 'Select Number of Passengers'}
              </h3>
              <button
                type="button"
                onClick={() => setPickerModal(null)}
                className="p-1.5 rounded-full hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            {pickerModal === 'passengers' ? (
              <div className="py-3">
                <div className="flex items-center justify-between bg-[#F5F1FB] rounded-2xl p-4">
                  <div>
                    <p className="text-sm font-bold text-[#1A1625]">Seats / Travelers</p>
                    <p className="text-xs text-[#7A7588]">Select up to 6 seats together</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onChangePassengerCount(Math.max(1, passengerCount - 1))}
                      className="w-9 h-9 rounded-xl bg-white border border-[#E5DFF3] flex items-center justify-center text-[#521C8E]"
                    >
                      <Minus size={15} />
                    </button>
                    <span className="text-base font-extrabold tabular-nums w-6 text-center text-[#1A1625]">
                      {passengerCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => onChangePassengerCount(Math.min(6, passengerCount + 1))}
                      className="w-9 h-9 rounded-xl bg-white border border-[#E5DFF3] flex items-center justify-center text-[#521C8E]"
                    >
                      <Plus size={15} />
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setPickerModal(null)}
                  className="w-full mt-4 py-3 rounded-full bg-[#521C8E] text-white text-sm font-bold"
                >
                  Apply ({passengerCount} {passengerCount > 1 ? 'Passengers' : 'Passenger'})
                </button>
              </div>
            ) : (
              <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar">
                {(pickerModal === 'local-from' || pickerModal === 'local-to'
                  ? LOCAL_STOPS
                  : pickerModal === 'inter-from' || pickerModal === 'inter-to'
                  ? INTERSTATE_CITIES
                  : dateOptions
                ).map((item) => {
                  const selected =
                    (pickerModal === 'local-from' && item === localFrom) ||
                    (pickerModal === 'local-to' && item === localTo) ||
                    (pickerModal === 'inter-from' && item === interstateFrom) ||
                    (pickerModal === 'inter-to' && item === interstateTo) ||
                    (pickerModal === 'date' && item === journeyDate);

                  return (
                    <button
                      key={item}
                      type="button"
                      onClick={() => {
                        if (pickerModal === 'local-from') onChangeLocalFrom(item);
                        if (pickerModal === 'local-to') onChangeLocalTo(item);
                        if (pickerModal === 'inter-from') onChangeInterstateFrom(item);
                        if (pickerModal === 'inter-to') onChangeInterstateTo(item);
                        if (pickerModal === 'date') onChangeJourneyDate(item);
                        setPickerModal(null);
                      }}
                      className={`w-full px-3.5 py-3 rounded-2xl border text-left text-xs font-bold flex items-center justify-between transition-colors ${
                        selected
                          ? 'bg-[#F5F1FB] border-[#521C8E] text-[#521C8E]'
                          : 'bg-white border-[#ECE8F4] text-[#1A1625] hover:bg-[#FAF8FE]'
                      }`}
                    >
                      <span>{item}</span>
                      {selected && <Check size={15} />}
                    </button>
                  );
                })}
              </div>
            )}
        </div>
      </InAppOverlay>
    </div>
  );
};
