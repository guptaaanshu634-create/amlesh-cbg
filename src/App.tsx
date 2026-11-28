import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EPASS_CATEGORIES,
  INITIAL_ACTIVE_PASSES,
  INITIAL_ACTIVE_TICKETS,
  INITIAL_HISTORY_TICKETS,
  INITIAL_NOTIFICATIONS,
  INTERSTATE_BUSES,
  LOCAL_BUSES,
} from './data/mockData';
import {
  ActivePass,
  ActiveTicket,
  BookingMode,
  BusFilterType,
  EPassCategory,
  HistoryTicket,
  InterstateBus,
  Language,
  LocalBus,
  NotificationItem,
  PassengerDraft,
  PaymentMethodType,
  ScreenRoute,
  TripType,
} from './types/bus';
import { useAuth } from './context/AuthContext';
import { BottomNavBar } from './components/common/BottomNavBar';
import { DesktopCompanion } from './components/desktop/DesktopCompanion';
import {
  CancelConfirmModal,
  FeedbackModal,
  NearbyStopsModal,
  PinkBusConfirmModal,
  SosModal,
  TicketActionsSheet,
} from './components/modals/AppModals';
import { LoginScreen, OtpScreen, SplashScreen } from './screens/AuthScreens';
import { HomeScreen } from './screens/HomeScreen';
import { AnnouncementsScreen, NearbyStopsScreen } from './screens/DiscoveryScreens';
import { BusListScreen } from './screens/BusListScreen';
import { SeatSelectionScreen } from './screens/SeatSelectionScreen';
import {
  PassengerDetailsScreen,
  PaymentScreen,
  ProcessingPurchaseScreen,
  ProcessingTicketGatewayScreen,
  QrTicketViewScreen,
  TicketGeneratedScreen,
} from './screens/BookingFlowScreens';
import {
  LiveTrackingScreen,
  MyTicketsScreen,
  TrackBusEntryScreen,
} from './screens/TicketsAndTrackingScreens';
import {
  CancelProcessingScreen,
  CancelSuccessScreen,
  CancelSummaryScreen,
  EPassApplyScreen,
  EPassDetailScreen,
  EPassScreen,
} from './screens/EPassAndCancelScreens';
import {
  HelpSupportScreen,
  NotificationsScreen,
  ProfileNotificationPrefsScreen,
  ProfilePaymentScreen,
  ProfilePersonalScreen,
  ProfileScreen,
  ProfileSecurityScreen,
  ProfileSettingsScreen,
} from './screens/ProfileAndSupportScreens';

const SCREENS_WITH_BOTTOM_NAV: ScreenRoute[] = [
  'home',
  'bus-list',
  'nearby-stops',
  'announcements',
  'qr-ticket',
  'my-tickets',
  'track-entry',
  'e-pass',
  'epass-detail',
  'cancel-summary',
  'cancel-processing',
  'cancel-success',
  'profile',
  'profile-personal',
  'profile-payment',
  'profile-security',
  'profile-notifications',
  'profile-settings',
  'help-support',
];

const AUTH_SCREENS: ScreenRoute[] = ['splash', 'login', 'otp'];

const PROTECTED_SCREENS: ScreenRoute[] = [
  'home',
  'bus-list',
  'select-seats',
  'passenger-details',
  'payment',
  'processing-gateway',
  'processing-ticket',
  'ticket-generated',
  'qr-ticket',
  'my-tickets',
  'track-entry',
  'live-tracking',
  'nearby-stops',
  'announcements',
  'e-pass',
  'e-pass-apply',
  'epass-detail',
  'cancel-summary',
  'cancel-processing',
  'cancel-success',
  'profile',
  'profile-personal',
  'profile-payment',
  'profile-security',
  'profile-notifications',
  'profile-settings',
  'notifications',
];

interface TrackedBusMeta {
  busName: string;
  busNumber: string;
  fromStop: string;
  toStop: string;
  fare: number;
  isPink: boolean;
}

export default function App() {
  const {
    isAuthenticated,
    lang,
    toggleLang,
    user,
    earnLoyaltyPoints,
    incrementTrips,
    refundToWallet,
    logout: authLogout,
    resetSessionForCompanion,
  } = useAuth();

  const [screen, setScreen] = useState<ScreenRoute>(isAuthenticated ? 'home' : 'splash');
  const [historyStack, setHistoryStack] = useState<ScreenRoute[]>([]);
  const [mode, setMode] = useState<BookingMode>('local');
  const [tripType, setTripType] = useState<TripType>('one-way');

  // Search state
  const [localFrom, setLocalFrom] = useState('Patna Junction');
  const [localTo, setLocalTo] = useState('Gandhi Maidan');
  const [interstateFrom, setInterstateFrom] = useState('Patna, Bihar');
  const [interstateTo, setInterstateTo] = useState('Delhi, Delhi');
  const [journeyDate, setJourneyDate] = useState('Today, 12 June 2026');
  const [busFilter, setBusFilter] = useState<BusFilterType>('all');

  // Booking selection state
  const [selectedLocalBus, setSelectedLocalBus] = useState<LocalBus>(LOCAL_BUSES[0]);
  const [selectedInterstateBus, setSelectedInterstateBus] = useState<InterstateBus>(
    INTERSTATE_BUSES[1],
  );
  const [selectedSeats, setSelectedSeats] = useState<string[]>(['B1']);
  const [passengerDraft, setPassengerDraft] = useState<PassengerDraft>({
    fullName: '',
    mobile: '',
    gender: user.gender,
    emergencyContact: '',
    passengerCount: 1,
    coPassengers: [],
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('upi');
  const [couponApplied, setCouponApplied] = useState<boolean>(true);
  const [paidAmount, setPaidAmount] = useState<number>(749);

  // Live Tracking context
  const [trackedBus, setTrackedBus] = useState<TrackedBusMeta>({
    busName: LOCAL_BUSES[0].name,
    busNumber: LOCAL_BUSES[0].busNumber,
    fromStop: 'Patna Junction',
    toStop: 'Gandhi Maidan',
    fare: LOCAL_BUSES[0].fare,
    isPink: LOCAL_BUSES[0].isPink,
  });

  // Tickets & Passes state
  const [activeTickets, setActiveTickets] = useState<ActiveTicket[]>(INITIAL_ACTIVE_TICKETS);
  const [historyTickets, setHistoryTickets] = useState<HistoryTicket[]>(INITIAL_HISTORY_TICKETS);
  const [currentTicket, setCurrentTicket] = useState<ActiveTicket>({
    id: 'generated-1',
    ticketId: 'BSRTC25052409141',
    bookingId: 'BSRTC-458721',
    busName: 'BSRTC Express',
    busNumber: 'BR01P1254',
    isPink: false,
    mode: 'interstate',
    from: 'Patna Junction',
    to: 'Anand Vihar ISBT',
    currentStop: 'Mithapur Bus Stand',
    droppingStop: 'Gandhi Maidan',
    journeyTime: '2:15 PM',
    departureTime: '08:30 PM',
    arrivalTime: '07:45 AM',
    reportingTime: '08:00 PM',
    date: '25 Jan 2026',
    fare: 749,
    passengerName: user.name,
    passengerCount: 1,
    seat: 'B1',
    seats: ['B1'],
    etaText: 'Arriving in 6 mins',
    status: 'Booking Confirmed',
    driverContact: '+91 9123500256',
  });

  const [activePasses, setActivePasses] = useState<ActivePass[]>(INITIAL_ACTIVE_PASSES);
  const [selectedPass, setSelectedPass] = useState<ActivePass>(INITIAL_ACTIVE_PASSES[0]);
  const [selectedEPassCategory, setSelectedEPassCategory] = useState<EPassCategory>(
    EPASS_CATEGORIES[0],
  );
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Modals & sheets
  const [pendingPinkBus, setPendingPinkBus] = useState<
    { type: 'local'; bus: LocalBus } | { type: 'interstate'; bus: InterstateBus } | null
  >(null);
  const [showTicketActions, setShowTicketActions] = useState(false);
  const [showCancelConfirmModal, setShowCancelConfirmModal] = useState(false);
  const [feedbackTarget, setFeedbackTarget] = useState<HistoryTicket | null>(null);
  const [showNearbyStops, setShowNearbyStops] = useState(false);
  const [showSos, setShowSos] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };

  const toggleSeatSelection = (seatId: string) => {
    setSelectedSeats((prev) => {
      if (prev.includes(seatId)) {
        return prev.filter((s) => s !== seatId);
      }
      if (prev.length >= 6) {
        triggerToast('Maximum 6 seats allowed per booking');
        return prev;
      }
      return [...prev, seatId];
    });
  };

  const downloadTicketReceipt = (ticket: ActiveTicket) => {
    const seatsLine = ticket.seats?.length ? ticket.seats.join(', ') : ticket.seat || 'General';
    const content = [
      '========================================',
      'BSRTC - WHERE IS MY BUS (E-TICKET)',
      'Bihar State Road Transport Corporation',
      '========================================',
      `Ticket ID      : ${ticket.ticketId}`,
      `Booking ID     : ${ticket.bookingId}`,
      `Status         : ${ticket.status}`,
      `Bus            : ${ticket.busName} (${ticket.busNumber})`,
      `Route          : ${ticket.from} -> ${ticket.to}`,
      `Date & Time    : ${ticket.date} | ${ticket.journeyTime}`,
      `Passenger      : ${ticket.passengerName} (${ticket.passengerCount})`,
      `Seat(s)        : ${seatsLine}`,
      `Total Paid     : Rs. ${ticket.fare}`,
      `Driver Contact : ${ticket.driverContact || '+91 9123500256'}`,
      '========================================',
    ].join('\n');

    try {
      const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${ticket.ticketId}-BSRTC-Ticket.txt`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      triggerToast('Ticket receipt downloaded to device');
    } catch {
      triggerToast('Ticket saved for offline boarding');
    }
  };

  const shareTicketDetails = async (ticket: ActiveTicket) => {
    const seatsLine = ticket.seats?.length ? ticket.seats.join(', ') : ticket.seat || 'General';
    const text = `BSRTC E-Ticket ${ticket.ticketId}: ${ticket.busName} (${ticket.from} → ${ticket.to}) on ${ticket.date} at ${ticket.journeyTime}. Seats: ${seatsLine}.`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'BSRTC Bus Ticket', text });
        return;
      }
    } catch {
      // Fallback to clipboard below
    }
    try {
      await navigator.clipboard.writeText(text);
      triggerToast('Ticket details copied for sharing');
    } catch {
      triggerToast('Ticket details ready to share');
    }
  };

  const navigateTo = (next: ScreenRoute) => {
    if (!isAuthenticated && PROTECTED_SCREENS.includes(next)) {
      setHistoryStack([]);
      setScreen('login');
      triggerToast('Please login to continue');
      return;
    }
    setHistoryStack((prev) => [...prev, screen]);
    setScreen(next);
  };

  const goBack = () => {
    if (screen === 'splash') return;
    if (screen === 'login') {
      setHistoryStack([]);
      setScreen('splash');
      return;
    }
    if (screen === 'otp') {
      setHistoryStack([]);
      setScreen('login');
      return;
    }
    setHistoryStack((prev) => {
      if (prev.length === 0) {
        setScreen(isAuthenticated ? 'home' : 'login');
        return [];
      }
      const copy = [...prev];
      const last = copy.pop() as ScreenRoute;
      if (!isAuthenticated && PROTECTED_SCREENS.includes(last)) {
        setScreen('login');
        return [];
      }
      if (isAuthenticated && AUTH_SCREENS.includes(last)) {
        setScreen('home');
        return [];
      }
      setScreen(last);
      return copy;
    });
  };

  const handleLogout = () => {
    authLogout();
    setHistoryStack([]);
    setPendingPinkBus(null);
    setShowTicketActions(false);
    setShowCancelConfirmModal(false);
    setFeedbackTarget(null);
    setShowNearbyStops(false);
    setShowSos(false);
    setScreen('login');
    triggerToast('Logged out successfully');
  };

  const handleCompleteBooking = () => {
    const isPink =
      mode === 'local' ? selectedLocalBus.isPink : selectedInterstateBus.isPink;
    const defaultName = isPink ? 'Priya Kumari' : user.name;
    const generatedTicketId =
      mode === 'local' ? 'BSRTC25052409141' : `TK${Math.floor(8912400 + (Date.now() % 9000))}`;
    const newTicket: ActiveTicket = {
      id: `tkt-${Date.now()}`,
      ticketId: generatedTicketId,
      bookingId: mode === 'local' ? 'BSRTC25052409141' : 'BSRTC-458721',
      busName: mode === 'local' ? selectedLocalBus.name : selectedInterstateBus.name,
      busNumber:
        mode === 'local' ? selectedLocalBus.busNumber : selectedInterstateBus.busNumber,
      isPink,
      mode,
      from: mode === 'local' ? localFrom : selectedInterstateBus.fromStop,
      to: mode === 'local' ? localTo : selectedInterstateBus.toStop,
      currentStop: selectedLocalBus.currentStop,
      droppingStop: localTo,
      journeyTime: mode === 'local' ? '2:15 PM' : selectedInterstateBus.departureTime,
      departureTime: '08:30 PM',
      arrivalTime: mode === 'local' ? '2:21 PM' : selectedInterstateBus.arrivalTime,
      reportingTime: '08:00 PM',
      date: mode === 'local' ? journeyDate : '25 Jan 2026',
      fare: paidAmount,
      passengerName: passengerDraft.fullName.trim() || defaultName,
      passengerCount:
        mode === 'local'
          ? passengerDraft.passengerCount
          : Math.max(1, selectedSeats.length),
      seat: mode === 'interstate' ? selectedSeats.join(', ') : undefined,
      seats: mode === 'interstate' ? selectedSeats : undefined,
      etaText: selectedLocalBus.isPink ? 'Arriving in 20 mins' : 'Arriving in 6 mins',
      status: mode === 'local' ? 'Active Journey' : 'Booking Confirmed',
      driverContact: '+91 9123500256',
    };

    setCurrentTicket(newTicket);
    setActiveTickets((prev) => [newTicket, ...prev]);
    incrementTrips();
    setNotifications((prev) => [
      {
        id: `notif-${Date.now()}`,
        title: `Ticket Confirmed · ${newTicket.ticketId}`,
        message: `${newTicket.busName} (${newTicket.from} → ${newTicket.to}) booked for ${newTicket.passengerName}.`,
        time: 'Just now',
        type: 'notification',
        unread: true,
      },
      ...prev,
    ]);
    setScreen(mode === 'local' ? 'qr-ticket' : 'ticket-generated');
  };

  const cancelRefundAmount =
    currentTicket.fare > 100 ? currentTicket.fare - 79 : currentTicket.fare;

  const handleConfirmCancellation = () => {
    setShowCancelConfirmModal(false);
    navigateTo('cancel-processing');
  };

  const handleFinishCancellation = () => {
    setActiveTickets((prev) => prev.filter((t) => t.id !== currentTicket.id));
    setHistoryTickets((prev) => [
      {
        id: `hist-${Date.now()}`,
        ticketId: currentTicket.ticketId,
        busName: currentTicket.busName,
        busNumber: currentTicket.busNumber,
        from: currentTicket.from,
        to: currentTicket.to,
        dateTime: '23 May 2026, 4:45 PM',
        duration: '18 mins',
        paymentStatus: 'Refund Processed',
        status: 'Cancelled',
      },
      ...prev,
    ]);
    if (paymentMethod === 'wallet') {
      refundToWallet(cancelRefundAmount);
    }
    setNotifications((prev) => [
      {
        id: `notif-ref-${Date.now()}`,
        title: `Refund Initiated · ₹${cancelRefundAmount}`,
        message: `Ticket ${currentTicket.ticketId} cancelled. Refund will reflect shortly.`,
        time: 'Just now',
        type: 'notification',
        unread: true,
      },
      ...prev,
    ]);
    setScreen('cancel-success');
  };

  const handleJumpFromCompanion = (
    target: ScreenRoute,
    opts?: { mode?: BookingMode; lang?: Language; pink?: boolean },
  ) => {
    if (opts?.mode) setMode(opts.mode);
    if (opts?.lang) {
      if (opts.lang !== lang) toggleLang();
    }
    if (opts?.pink !== undefined) {
      const bus = opts.pink ? INTERSTATE_BUSES[0] : INTERSTATE_BUSES[1];
      setSelectedInterstateBus(bus);
      setSelectedSeats([opts.pink ? 'B3' : 'B1']);
      setPaidAmount(opts.pink ? 849 : 749);
    }
    if (AUTH_SCREENS.includes(target)) {
      resetSessionForCompanion(false);
      setHistoryStack([]);
    } else {
      resetSessionForCompanion(true);
    }
    setScreen(target);
  };

  const renderScreen = () => {
    const activeScreen: ScreenRoute =
      !isAuthenticated && PROTECTED_SCREENS.includes(screen) ? 'login' : screen;

    switch (activeScreen) {
      case 'splash':
        return (
          <SplashScreen
            onContinue={() => {
              if (isAuthenticated) {
                setHistoryStack([]);
                setScreen('home');
              } else {
                navigateTo('login');
              }
            }}
          />
        );
      case 'login':
        return <LoginScreen onBack={goBack} onSendOtp={() => navigateTo('otp')} />;
      case 'otp':
        return (
          <OtpScreen
            onBack={goBack}
            onHelp={() => navigateTo('help-support')}
            onVerify={() => {
              setHistoryStack([]);
              setScreen('home');
            }}
          />
        );
      case 'home':
        return (
          <HomeScreen
            lang={lang}
            onToggleLang={toggleLang}
            mode={mode}
            onChangeMode={setMode}
            localFrom={localFrom}
            localTo={localTo}
            onChangeLocalFrom={setLocalFrom}
            onChangeLocalTo={setLocalTo}
            onSwapLocal={() => {
              setLocalFrom(localTo);
              setLocalTo(localFrom);
            }}
            interstateFrom={interstateFrom}
            interstateTo={interstateTo}
            onChangeInterstateFrom={setInterstateFrom}
            onChangeInterstateTo={setInterstateTo}
            onSwapInterstate={() => {
              setInterstateFrom(interstateTo);
              setInterstateTo(interstateFrom);
            }}
            journeyDate={journeyDate}
            onChangeJourneyDate={setJourneyDate}
            passengerCount={passengerDraft.passengerCount}
            onChangePassengerCount={(count) =>
              setPassengerDraft((d) => ({ ...d, passengerCount: count }))
            }
            tripType={tripType}
            onChangeTripType={setTripType}
            activeFilter={busFilter}
            onSelectFilter={setBusFilter}
            onSearchBuses={(override) => {
              if (override) setBusFilter(override);
              navigateTo('bus-list');
            }}
            onNavigate={navigateTo}
            onOpenNearbyStops={() => navigateTo('nearby-stops')}
            onOpenSos={() => setShowSos(true)}
            onTrackMapBus={() => {
              setTrackedBus({
                busName: LOCAL_BUSES[0].name,
                busNumber: LOCAL_BUSES[0].busNumber,
                fromStop: localFrom,
                toStop: localTo,
                fare: LOCAL_BUSES[0].fare,
                isPink: LOCAL_BUSES[0].isPink,
              });
              navigateTo('live-tracking');
            }}
          />
        );
      case 'nearby-stops':
        return (
          <NearbyStopsScreen
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onSelectStop={(stopName) => {
              setLocalFrom(stopName);
              setMode('local');
              navigateTo('bus-list');
            }}
            onTrackLive={() => navigateTo('live-tracking')}
          />
        );
      case 'announcements':
        return (
          <AnnouncementsScreen
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onBookPinkBus={() => {
              setMode('local');
              setBusFilter('pink');
              navigateTo('bus-list');
            }}
            onTrackLive={() => navigateTo('live-tracking')}
          />
        );
      case 'bus-list':
        return (
          <BusListScreen
            mode={mode}
            from={mode === 'local' ? localFrom : interstateFrom}
            to={mode === 'local' ? localTo : interstateTo}
            journeyDate={journeyDate}
            passengerCount={passengerDraft.passengerCount}
            filter={busFilter}
            onChangeFilter={setBusFilter}
            onBack={goBack}
            onSwap={() => {
              if (mode === 'local') {
                setLocalFrom(localTo);
                setLocalTo(localFrom);
              } else {
                setInterstateFrom(interstateTo);
                setInterstateTo(interstateFrom);
              }
            }}
            onNotifications={() => navigateTo('notifications')}
            onUpdateInterstateRoute={(nextFrom, nextTo, nextPassengers) => {
              setInterstateFrom(nextFrom);
              setInterstateTo(nextTo);
              setPassengerDraft((d) => ({ ...d, passengerCount: nextPassengers }));
            }}
            onTrackLocalBus={(bus) => {
              setSelectedLocalBus(bus);
              setTrackedBus({
                busName: bus.name,
                busNumber: bus.busNumber,
                fromStop: bus.currentStop,
                toStop: bus.nextStop,
                fare: bus.fare,
                isPink: bus.isPink,
              });
              navigateTo('live-tracking');
            }}
            onBookLocalBus={(bus) => {
              if (bus.isPink) {
                setPendingPinkBus({ type: 'local', bus });
              } else {
                setSelectedLocalBus(bus);
                setPaidAmount(bus.fare * passengerDraft.passengerCount);
                navigateTo('passenger-details');
              }
            }}
            onSelectInterstateBus={(bus) => {
              if (bus.isPink) {
                setPendingPinkBus({ type: 'interstate', bus });
              } else {
                setSelectedInterstateBus(bus);
                setSelectedSeats(['B1']);
                navigateTo('select-seats');
              }
            }}
          />
        );
      case 'select-seats':
        return (
          <SeatSelectionScreen
            bus={selectedInterstateBus}
            selectedSeats={selectedSeats}
            onToggleSeat={toggleSeatSelection}
            onClearSeats={() => setSelectedSeats([])}
            onBack={goBack}
            onContinue={() => navigateTo('passenger-details')}
          />
        );
      case 'passenger-details':
        return (
          <PassengerDetailsScreen
            mode={mode}
            localBus={selectedLocalBus}
            interstateBus={selectedInterstateBus}
            selectedSeats={selectedSeats}
            draft={passengerDraft}
            onChangeDraft={setPassengerDraft}
            paymentMethod={paymentMethod}
            onChangePayment={setPaymentMethod}
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onProceed={() => {
              if (mode === 'local') {
                setPaidAmount(selectedLocalBus.fare * passengerDraft.passengerCount);
              }
              navigateTo('payment');
            }}
          />
        );
      case 'payment':
        return (
          <PaymentScreen
            mode={mode}
            localBus={selectedLocalBus}
            interstateBus={selectedInterstateBus}
            selectedSeats={selectedSeats}
            passengerName={passengerDraft.fullName}
            passengerCount={passengerDraft.passengerCount}
            paymentMethod={paymentMethod}
            onChangePayment={setPaymentMethod}
            couponApplied={couponApplied}
            onApplyCoupon={(code) => {
              if (code.trim().toUpperCase() === 'SAVE50') {
                setCouponApplied(true);
                triggerToast('SAVE50 applied! ₹50 instant discount.');
              } else {
                triggerToast('Use coupon code SAVE50 for ₹50 off.');
              }
            }}
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onPayNow={(finalAmount) => {
              setPaidAmount(finalAmount);
              navigateTo('processing-gateway');
            }}
          />
        );
      case 'processing-gateway':
        return (
          <ProcessingTicketGatewayScreen
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onContinueToQr={() => navigateTo('processing-ticket')}
          />
        );
      case 'processing-ticket':
        return (
          <ProcessingPurchaseScreen
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onComplete={handleCompleteBooking}
          />
        );
      case 'ticket-generated':
        return (
          <TicketGeneratedScreen
            ticket={currentTicket}
            onBack={() => setScreen('home')}
            onDownload={() => downloadTicketReceipt(currentTicket)}
            onShare={() => shareTicketDetails(currentTicket)}
            onCancel={() => navigateTo('cancel-summary')}
            onOpenMenu={() => setShowTicketActions(true)}
          />
        );
      case 'qr-ticket':
        return (
          <QrTicketViewScreen
            ticket={currentTicket}
            onBack={() => setScreen('home')}
            onNotifications={() => navigateTo('notifications')}
            onDownload={() => downloadTicketReceipt(currentTicket)}
            onCancel={() => navigateTo('cancel-summary')}
          />
        );
      case 'my-tickets':
        return (
          <MyTicketsScreen
            activeTickets={activeTickets}
            historyTickets={historyTickets}
            onNotifications={() => navigateTo('notifications')}
            onTrackTicket={(ticket) => {
              setTrackedBus({
                busName: ticket.busName,
                busNumber: ticket.busNumber,
                fromStop: ticket.from,
                toStop: ticket.to,
                fare: ticket.fare,
                isPink: ticket.isPink,
              });
              navigateTo('live-tracking');
            }}
            onViewTicket={(ticket) => {
              setCurrentTicket(ticket);
              navigateTo(ticket.mode === 'interstate' ? 'ticket-generated' : 'qr-ticket');
            }}
            onOpenFeedback={(hist) => setFeedbackTarget(hist)}
          />
        );
      case 'track-entry':
        return (
          <TrackBusEntryScreen
            activeTickets={activeTickets}
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onTrackById={(ticketId) => {
              const matched = activeTickets.find(
                (t) => t.ticketId.toUpperCase() === ticketId.toUpperCase(),
              );
              if (matched) {
                setTrackedBus({
                  busName: matched.busName,
                  busNumber: matched.busNumber,
                  fromStop: matched.from,
                  toStop: matched.to,
                  fare: matched.fare,
                  isPink: matched.isPink,
                });
              }
              navigateTo('live-tracking');
            }}
          />
        );
      case 'live-tracking':
        return (
          <LiveTrackingScreen
            busName={trackedBus.busName}
            busNumber={trackedBus.busNumber}
            fromStop={trackedBus.fromStop}
            toStop={trackedBus.toStop}
            fare={trackedBus.fare}
            isPink={trackedBus.isPink}
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onBookTicket={() => {
              setMode('local');
              setSelectedLocalBus(LOCAL_BUSES[0]);
              navigateTo('passenger-details');
            }}
            onShareLocation={async (summary) => {
              try {
                await navigator.clipboard.writeText(summary);
                triggerToast('Live bus GPS link copied to share');
              } catch {
                triggerToast('Live bus location shared');
              }
            }}
          />
        );
      case 'e-pass':
        return (
          <EPassScreen
            activePasses={activePasses}
            onBack={goBack}
            onApply={(cat) => {
              setSelectedEPassCategory(cat);
              navigateTo('e-pass-apply');
            }}
            onViewPass={(pass) => {
              setSelectedPass(pass);
              navigateTo('epass-detail');
            }}
          />
        );
      case 'e-pass-apply':
        return (
          <EPassApplyScreen
            category={selectedEPassCategory}
            onBack={goBack}
            onCompletePass={(newPass) => {
              setActivePasses((prev) => [newPass, ...prev]);
              setSelectedPass(newPass);
              setScreen('epass-detail');
              triggerToast(`${newPass.title} activated!`);
            }}
          />
        );
      case 'epass-detail':
        return (
          <EPassDetailScreen
            pass={selectedPass}
            onBack={goBack}
            onDownloadPass={() => triggerToast(`${selectedPass.passNumber} saved for offline use`)}
            onSharePass={async () => {
              try {
                await navigator.clipboard.writeText(
                  `BSRTC e-Pass ${selectedPass.passNumber} (${selectedPass.title}) valid till ${selectedPass.validTill}`,
                );
                triggerToast('e-Pass details copied');
              } catch {
                triggerToast('e-Pass ready to share');
              }
            }}
          />
        );
      case 'cancel-summary':
        return (
          <CancelSummaryScreen
            ticket={currentTicket}
            onBack={goBack}
            onContinueCancellation={() => setShowCancelConfirmModal(true)}
          />
        );
      case 'cancel-processing':
        return (
          <CancelProcessingScreen onBack={goBack} onComplete={handleFinishCancellation} />
        );
      case 'cancel-success':
        return (
          <CancelSuccessScreen
            refundAmount={cancelRefundAmount}
            referenceId={currentTicket.fare > 100 ? 'REF784544' : 'REF784521'}
            onGoHome={() => setScreen('home')}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            tripsCount={user.tripsCount}
            onNavigate={navigateTo}
            onLogout={handleLogout}
          />
        );
      case 'profile-personal':
        return (
          <ProfilePersonalScreen
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onSavedToast={triggerToast}
          />
        );
      case 'profile-payment':
        return (
          <ProfilePaymentScreen
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onToast={triggerToast}
          />
        );
      case 'profile-security':
        return (
          <ProfileSecurityScreen
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onLogout={handleLogout}
            onToast={triggerToast}
          />
        );
      case 'profile-notifications':
        return (
          <ProfileNotificationPrefsScreen
            onBack={goBack}
            onOpenInbox={() => navigateTo('notifications')}
          />
        );
      case 'profile-settings':
        return (
          <ProfileSettingsScreen
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
            onToast={triggerToast}
          />
        );
      case 'help-support':
        return (
          <HelpSupportScreen
            onBack={goBack}
            onNotifications={() => navigateTo('notifications')}
          />
        );
      case 'notifications':
        return (
          <NotificationsScreen
            items={notifications}
            onClearAll={() => setNotifications([])}
            onDismissOne={(id) =>
              setNotifications((prev) => prev.filter((item) => item.id !== id))
            }
            onBack={goBack}
          />
        );
    }
  };

  const showBottomNav = isAuthenticated && SCREENS_WITH_BOTTOM_NAV.includes(screen);

  return (
    <div className="min-h-screen bg-[#F3EFFA] lg:py-6 lg:px-8 flex items-center justify-center">
      <div className="w-full max-w-7xl lg:grid lg:grid-cols-[410px_1fr] lg:gap-8 lg:items-center">
        {/* Interactive Mobile App Frame (full-bleed on mobile, phone viewport on desktop) */}
        <main className="w-full lg:w-[410px] h-dvh lg:h-[820px] bg-white lg:rounded-[40px] lg:border-[8px] lg:border-[#1E1A2D] lg:shadow-[0_28px_70px_rgba(30,26,45,0.25)] overflow-hidden flex flex-col relative mx-auto">
          {/* Dynamic Status Bar on Desktop Preview */}
          <div className="hidden lg:flex items-center justify-between px-6 pt-2.5 pb-1 bg-white text-[11px] font-bold text-[#1A1625] shrink-0">
            <span>9:41</span>
            <div className="w-20 h-4 bg-[#1E1A2D] rounded-full" />
            <span className="tracking-tight">5G 100%</span>
          </div>

          <div className="flex-1 overflow-y-auto overflow-x-hidden no-scrollbar relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={screen}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="min-h-full w-full"
              >
                {renderScreen()}
              </motion.div>
            </AnimatePresence>
          </div>

          {showBottomNav && <BottomNavBar activeScreen={screen} onNavigate={navigateTo} />}

          {/* All alerts, bottom sheets, and modals portal inside the mobile viewport */}
          <div id="app-overlay-root" className="contents" />

          <PinkBusConfirmModal
            open={pendingPinkBus !== null}
            onCancel={() => setPendingPinkBus(null)}
            onConfirm={() => {
              if (!pendingPinkBus) return;
              if (pendingPinkBus.type === 'local') {
                setSelectedLocalBus(pendingPinkBus.bus);
                setPassengerDraft((d) => ({ ...d, gender: 'Female' }));
                setPaidAmount(pendingPinkBus.bus.fare * passengerDraft.passengerCount);
                setPendingPinkBus(null);
                navigateTo('passenger-details');
              } else {
                setSelectedInterstateBus(pendingPinkBus.bus);
                setSelectedSeats(['B3']);
                setPassengerDraft((d) => ({ ...d, gender: 'Female' }));
                setPendingPinkBus(null);
                navigateTo('select-seats');
              }
            }}
          />

          <TicketActionsSheet
            open={showTicketActions}
            onClose={() => setShowTicketActions(false)}
            onDownload={() => {
              setShowTicketActions(false);
              downloadTicketReceipt(currentTicket);
            }}
            onShare={() => {
              setShowTicketActions(false);
              shareTicketDetails(currentTicket);
            }}
            onAddWallet={() => {
              setShowTicketActions(false);
              triggerToast('Ticket added to BSRTC Wallet');
            }}
            onCancelTicket={() => {
              setShowTicketActions(false);
              navigateTo('cancel-summary');
            }}
            onSupport={() => {
              setShowTicketActions(false);
              navigateTo('help-support');
            }}
          />

          <CancelConfirmModal
            open={showCancelConfirmModal}
            refundAmount={cancelRefundAmount}
            onKeep={() => setShowCancelConfirmModal(false)}
            onConfirmCancel={handleConfirmCancellation}
          />

          <FeedbackModal
            open={feedbackTarget !== null}
            routeLabel={
              feedbackTarget
                ? `${feedbackTarget.from} → ${feedbackTarget.to}`
                : 'Patna Junction → Anand Vihar ISBT'
            }
            onSkip={() => setFeedbackTarget(null)}
            onSubmit={(rating) => {
              if (feedbackTarget) {
                setHistoryTickets((prev) =>
                  prev.map((h) =>
                    h.id === feedbackTarget.id
                      ? { ...h, feedbackSubmitted: true, rating }
                      : h,
                  ),
                );
                earnLoyaltyPoints(20);
                triggerToast('+20 Loyalty Points earned! Thank you.');
              }
              setFeedbackTarget(null);
            }}
          />

          <NearbyStopsModal
            open={showNearbyStops}
            onClose={() => setShowNearbyStops(false)}
            onSelectStop={(stopName) => {
              setLocalFrom(stopName);
              setShowNearbyStops(false);
              setMode('local');
              navigateTo('bus-list');
            }}
          />

          <SosModal open={showSos} onClose={() => setShowSos(false)} />

          {toastMsg && (
            <div className="absolute top-12 left-1/2 -translate-x-1/2 z-[60] bg-[#1A1625] text-white text-xs font-semibold px-4 py-2 rounded-full shadow-lg whitespace-nowrap">
              {toastMsg}
            </div>
          )}
        </main>

        {/* Desktop Companion Panel (Screen Jumper + React Native CLI Android Explorer) */}
        <DesktopCompanion
          currentScreen={screen}
          mode={mode}
          lang={lang}
          onJumpTo={handleJumpFromCompanion}
        />
      </div>
    </div>
  );
}
