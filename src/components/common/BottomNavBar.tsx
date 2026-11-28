import React from 'react';
import { Home, Route, Ticket, User } from 'lucide-react';
import { ScreenRoute } from '../../types/bus';

interface BottomNavBarProps {
  activeScreen: ScreenRoute;
  onNavigate: (screen: ScreenRoute) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activeScreen, onNavigate }) => {
  const isHome = [
    'home',
    'bus-list',
    'select-seats',
    'nearby-stops',
    'announcements',
    'qr-ticket',
    'cancel-summary',
    'cancel-processing',
    'cancel-success',
  ].includes(activeScreen);
  const isTickets = ['my-tickets', 'e-pass', 'e-pass-apply', 'epass-detail'].includes(activeScreen);
  const isTrack = ['track-entry', 'live-tracking'].includes(activeScreen);
  const isProfile = [
    'profile',
    'profile-personal',
    'profile-payment',
    'profile-security',
    'profile-notifications',
    'profile-settings',
    'help-support',
    'notifications',
  ].includes(activeScreen);

  const items: { id: string; screen: ScreenRoute; active: boolean; label: string; icon: React.ReactNode }[] = [
    {
      id: 'home',
      screen: 'home',
      active: isHome,
      label: 'Home',
      icon: <Home size={20} strokeWidth={2.1} />,
    },
    {
      id: 'tickets',
      screen: 'my-tickets',
      active: isTickets,
      label: 'My Tickets',
      icon: <Ticket size={20} strokeWidth={2.1} />,
    },
    {
      id: 'track',
      screen: 'track-entry',
      active: isTrack,
      label: 'Track Bus',
      icon: <Route size={20} strokeWidth={2.1} />,
    },
    {
      id: 'profile',
      screen: 'profile',
      active: isProfile,
      label: 'Profile',
      icon: <User size={20} strokeWidth={2.1} />,
    },
  ];

  return (
    <nav
      aria-label="Primary Navigation"
      className="sticky bottom-3 z-30 mx-4 mb-3 bg-white/95 backdrop-blur-md rounded-full border border-[#ECE8F4] shadow-[0_8px_28px_rgba(82,28,142,0.12)] px-3 py-1.5"
    >
      <div className="grid grid-cols-4 items-center">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.screen)}
            aria-label={item.label}
            className="flex flex-col items-center justify-center py-1 min-h-[44px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#521C8E] rounded-full"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                item.active
                  ? 'bg-[#F5F1FB] text-[#521C8E] shadow-inner'
                  : 'text-[#1A1625] hover:bg-slate-100'
              }`}
            >
              {item.icon}
            </div>
          </button>
        ))}
      </div>
    </nav>
  );
};
