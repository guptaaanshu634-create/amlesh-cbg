import React, { useState } from 'react';
import { Code2, Layers, Smartphone } from 'lucide-react';
import { BookingMode, Language, ScreenRoute } from '../../types/bus';
import { BSRTCLogoIcon } from '../common/BusArtwork';

interface DesktopCompanionProps {
  currentScreen: ScreenRoute;
  mode: BookingMode;
  lang: Language;
  onJumpTo: (screen: ScreenRoute, opts?: { mode?: BookingMode; lang?: Language; pink?: boolean }) => void;
}

const RN_PROJECT_FILES = [
  {
    path: 'mobile-rn/package.json',
    lang: 'JSON',
    summary: 'React Native CLI 0.75.4 · React Navigation 6 · Maps · QR SVG',
  },
  {
    path: 'mobile-rn/index.js',
    lang: 'JS',
    summary: 'AppRegistry entry point registering WhereIsMyBus root component',
  },
  {
    path: 'mobile-rn/App.tsx',
    lang: 'TSX',
    summary: 'SafeAreaProvider + NavigationContainer + AppNavigator root',
  },
  {
    path: 'mobile-rn/src/navigation/AppNavigator.tsx',
    lang: 'TSX',
    summary: 'NativeStackNavigator + Floating BottomTabNavigator (Home, Tickets, Track, Profile)',
  },
  {
    path: 'mobile-rn/src/theme/tokens.ts',
    lang: 'TS',
    summary: 'BSRTC Purple (#521C8E), Pink Bus (#F03881), Spacing & Radii tokens',
  },
  {
    path: 'mobile-rn/src/data/busData.ts',
    lang: 'TS',
    summary: 'Hardcoded BSRTC Express, Pink Bus, Deluxe, Shatabdi & User Profile data',
  },
  {
    path: 'mobile-rn/src/screens/AuthScreens.tsx',
    lang: 'TSX',
    summary: 'SplashScreen, LoginScreen (+91 + WhatsApp toggle), OtpScreen',
  },
  {
    path: 'mobile-rn/src/screens/HomeScreen.tsx',
    lang: 'TSX',
    summary: 'Local/Interstate tabs, English/Hindi switch, Pink Bus banner, Quick Actions',
  },
  {
    path: 'mobile-rn/src/screens/BookingAndTrackingScreens.tsx',
    lang: 'TSX',
    summary: 'BusList, SeatSelection, QrTicket, LiveTracking, MyTickets, e-Pass, Profile',
  },
  {
    path: 'mobile-rn/android/app/build.gradle',
    lang: 'Gradle',
    summary: 'compileSdk 35 · minSdk 24 · Hermes enabled · com.whereismybus',
  },
  {
    path: 'mobile-rn/android/app/src/main/AndroidManifest.xml',
    lang: 'XML',
    summary: 'GPS Fine/Coarse Location & Notification permissions for live bus tracking',
  },
];

export const DesktopCompanion: React.FC<DesktopCompanionProps> = ({
  currentScreen,
  mode,
  lang,
  onJumpTo,
}) => {
  const [panelTab, setPanelTab] = useState<'screens' | 'rn'>('screens');

  const screenGroups: {
    group: string;
    items: {
      label: string;
      screen: ScreenRoute;
      opts?: { mode?: BookingMode; lang?: Language; pink?: boolean };
    }[];
  }[] = [
    {
      group: 'Onboarding & Auth',
      items: [
        { label: 'Splash Screen', screen: 'splash' },
        { label: 'Login (+91)', screen: 'login' },
        { label: 'OTP Verification', screen: 'otp' },
      ],
    },
    {
      group: 'Home & Discovery',
      items: [
        { label: 'Home · Local Bus (EN)', screen: 'home', opts: { mode: 'local', lang: 'en' } },
        { label: 'Home · Interstate (EN)', screen: 'home', opts: { mode: 'interstate', lang: 'en' } },
        { label: 'Home · हिन्दी (HI)', screen: 'home', opts: { mode: 'local', lang: 'hi' } },
        { label: 'Nearby Bus Stops', screen: 'nearby-stops' },
        { label: 'BSRTC Announcements', screen: 'announcements' },
      ],
    },
    {
      group: 'Booking, Seats & Checkout',
      items: [
        { label: 'Local Bus List', screen: 'bus-list', opts: { mode: 'local' } },
        { label: 'Interstate Bus List', screen: 'bus-list', opts: { mode: 'interstate' } },
        { label: 'Seats · BSRTC Express', screen: 'select-seats', opts: { mode: 'interstate', pink: false } },
        { label: 'Seats · Pink Bus (Women)', screen: 'select-seats', opts: { mode: 'interstate', pink: true } },
        { label: 'Passenger Details', screen: 'passenger-details' },
        { label: 'Payment & SAVE50', screen: 'payment' },
        { label: 'Processing Gateway (Notch)', screen: 'processing-gateway' },
        { label: 'Processing Purchase', screen: 'processing-ticket' },
        { label: 'Ticket Confirmed', screen: 'ticket-generated' },
        { label: 'Local QR Ticket', screen: 'qr-ticket' },
      ],
    },
    {
      group: 'Tracking, Tickets, e-Pass & Cancel',
      items: [
        { label: 'My Tickets (Active & History)', screen: 'my-tickets' },
        { label: 'Track by Ticket ID', screen: 'track-entry' },
        { label: 'Live Bus Tracking Map', screen: 'live-tracking' },
        { label: 'Digital e-Pass Hub', screen: 'e-pass' },
        { label: 'Apply Student e-Pass', screen: 'e-pass-apply' },
        { label: 'Active e-Pass Detail', screen: 'epass-detail' },
        { label: 'Cancel & Refund Summary', screen: 'cancel-summary' },
        { label: 'Cancellation Processing', screen: 'cancel-processing' },
        { label: 'Cancellation Success', screen: 'cancel-success' },
      ],
    },
    {
      group: 'Profile, Wallet & Support',
      items: [
        { label: 'Profile Overview', screen: 'profile' },
        { label: 'Profile · Personal Info', screen: 'profile-personal' },
        { label: 'Profile · Payment & Wallet', screen: 'profile-payment' },
        { label: 'Profile · Security & PIN', screen: 'profile-security' },
        { label: 'Profile · Alert Preferences', screen: 'profile-notifications' },
        { label: 'Profile · App Settings', screen: 'profile-settings' },
        { label: 'Help & Support', screen: 'help-support' },
        { label: 'Notification Inbox', screen: 'notifications' },
      ],
    },
  ];

  return (
    <aside className="hidden lg:flex flex-col justify-between bg-white rounded-3xl border border-[#ECE8F4] shadow-[0_12px_40px_rgba(82,28,142,0.06)] p-6 h-[820px]">
      <div className="overflow-y-auto no-scrollbar pr-1">
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <BSRTCLogoIcon size={44} />
            <div>
              <h2 className="text-lg font-extrabold text-[#521C8E] leading-tight">
                Where Is My Bus
              </h2>
              <p className="text-xs text-[#7A7588]">
                BSRTC Patna · Hardcoded Static UI &amp; React Native CLI Android
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#F4F2F8]">
            <button
              type="button"
              onClick={() => setPanelTab('screens')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                panelTab === 'screens'
                  ? 'bg-white text-[#521C8E] shadow-xs'
                  : 'text-[#5C5868]'
              }`}
            >
              <Layers size={14} />
              <span>All Screens</span>
            </button>
            <button
              type="button"
              onClick={() => setPanelTab('rn')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                panelTab === 'rn'
                  ? 'bg-white text-[#521C8E] shadow-xs'
                  : 'text-[#5C5868]'
              }`}
            >
              <Code2 size={14} />
              <span>RN CLI Android</span>
            </button>
          </div>
        </div>

        {panelTab === 'screens' ? (
          <div className="mt-4 space-y-5">
            {screenGroups.map((grp) => (
              <div key={grp.group}>
                <h3 className="text-xs font-bold text-[#7A7588] mb-2">{grp.group}</h3>
                <div className="grid grid-cols-2 xl:grid-cols-3 gap-2">
                  {grp.items.map((item) => {
                    const isExact =
                      currentScreen === item.screen &&
                      (!item.opts?.mode || item.opts.mode === mode) &&
                      (!item.opts?.lang || item.opts.lang === lang);
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={() => onJumpTo(item.screen, item.opts)}
                        className={`px-3 py-2 rounded-xl border text-left text-xs font-semibold transition-all truncate ${
                          isExact
                            ? 'bg-[#521C8E] text-white border-[#521C8E] shadow-sm'
                            : 'bg-[#FAF8FE] text-[#1A1625] border-[#ECE8F4] hover:border-[#521C8E]/50'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl bg-[#F5F1FB] border border-[#DDD6FE] p-3.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#521C8E] mb-1">
                <Smartphone size={15} />
                <span>React Native CLI Android Project (/mobile-rn)</span>
              </div>
              <p className="text-xs text-[#5C5868] leading-relaxed">
                Generated with JavaScript (<code className="font-mono">index.js</code>,{' '}
                <code className="font-mono">metro.config.js</code>) &amp; TypeScript (
                <code className="font-mono">App.tsx</code>, typed React Navigation 6, Kotlin{' '}
                <code className="font-mono">MainActivity.kt</code>, Gradle).
              </p>
              <div className="mt-2.5 bg-[#1A1625] text-[#EDE9FE] rounded-xl px-3 py-2 font-mono text-[11px]">
                cd mobile-rn &amp;&amp; npm install &amp;&amp; npx react-native run-android
              </div>
            </div>

            <div className="divide-y divide-slate-100 border border-[#ECE8F4] rounded-2xl bg-white">
              {RN_PROJECT_FILES.map((file) => (
                <div key={file.path} className="px-3.5 py-2.5 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold font-mono text-[#521C8E] truncate">
                      {file.path}
                    </p>
                    <p className="text-[11px] text-[#7A7588] mt-0.5">{file.summary}</p>
                  </div>
                  <span className="text-[10px] font-bold text-[#5C5868] bg-[#F4F2F8] px-2 py-0.5 rounded shrink-0">
                    {file.lang}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#7A7588]">
        <span>BSRTC · Patna Junction ↔ Gandhi Maidan / Delhi ISBT</span>
        <span className="font-semibold text-[#521C8E]">v1.0.0 Static Prototype</span>
      </div>
    </aside>
  );
};
