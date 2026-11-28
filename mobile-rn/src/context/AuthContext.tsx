import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { RN_USER } from '../data/busData';

export type Language = 'en' | 'hi';

export interface RNUserProfile {
  name: string;
  location: string;
  tier: string;
  phone: string;
  email: string;
  college: string;
  studentId: string;
  gender: 'Male' | 'Female';
  tripsCount: number;
  walletBalance: number;
  loyaltyPoints: number;
}

export interface RNSavedPayment {
  id: string;
  type: 'upi' | 'card';
  title: string;
  subtitle: string;
  isDefault: boolean;
}

export interface RNActiveTicket {
  id: string;
  ticketId: string;
  busName: string;
  busNumber: string;
  from: string;
  to: string;
  fare: number;
  seats?: string[];
  passengerName: string;
  mode: 'local' | 'interstate';
  date: string;
  time: string;
}

export interface RNActivePass {
  id: string;
  title: string;
  validTill: string;
  holderName: string;
  passNumber: string;
}

interface AuthContextValue {
  isAuthenticated: boolean;
  loginMobile: string;
  lang: Language;
  user: RNUserProfile;
  savedPayments: RNSavedPayment[];
  activeTickets: RNActiveTicket[];
  activePasses: RNActivePass[];
  biometricEnabled: boolean;
  pinEnabled: boolean;
  whatsappAlerts: boolean;
  busArrivalAlerts: boolean;
  setLoginMobile: (mobile: string) => void;
  completeLogin: (mobile: string) => void;
  logout: () => void;
  setLang: (l: Language) => void;
  toggleLang: () => void;
  updateProfile: (patch: Partial<RNUserProfile>) => void;
  topUpWallet: (amount: number) => void;
  deductWallet: (amount: number) => boolean;
  earnLoyaltyPoints: (pts: number) => void;
  addTicket: (ticket: RNActiveTicket) => void;
  cancelTicket: (ticketId: string) => void;
  addPass: (pass: RNActivePass) => void;
  addPaymentMethod: (title: string, type: 'upi' | 'card') => void;
  setBiometricEnabled: (v: boolean) => void;
  setPinEnabled: (v: boolean) => void;
  setWhatsappAlerts: (v: boolean) => void;
  setBusArrivalAlerts: (v: boolean) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }): React.JSX.Element {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginMobile, setLoginMobile] = useState('9354730602');
  const [lang, setLang] = useState<Language>('en');
  const [biometricEnabled, setBiometricEnabled] = useState(true);
  const [pinEnabled, setPinEnabled] = useState(false);
  const [whatsappAlerts, setWhatsappAlerts] = useState(true);
  const [busArrivalAlerts, setBusArrivalAlerts] = useState(true);

  const [user, setUser] = useState<RNUserProfile>({
    name: RN_USER.name,
    location: RN_USER.location,
    tier: RN_USER.tier,
    phone: RN_USER.phone,
    email: RN_USER.email,
    college: RN_USER.college,
    studentId: RN_USER.studentId,
    gender: 'Male',
    tripsCount: RN_USER.trips,
    walletBalance: parseFloat(RN_USER.walletBalance) || 120.5,
    loyaltyPoints: RN_USER.loyaltyPoints,
  });

  const [savedPayments, setSavedPayments] = useState<RNSavedPayment[]>([
    {
      id: 'pm-1',
      type: 'upi',
      title: 'rahulkumar@okaxis',
      subtitle: 'Google Pay / PhonePe UPI',
      isDefault: true,
    },
    {
      id: 'pm-2',
      type: 'card',
      title: 'RuPay Debit •••• 4582',
      subtitle: 'State Bank of India',
      isDefault: false,
    },
  ]);

  const [activeTickets, setActiveTickets] = useState<RNActiveTicket[]>([
    {
      id: 'tkt-init-1',
      ticketId: 'TK8912354',
      busName: 'BSRTC Express',
      busNumber: 'BR01PA4587',
      from: 'Patna Junction',
      to: 'Gandhi Maidan',
      fare: 35,
      passengerName: RN_USER.name,
      mode: 'local',
      date: '12 June 2026',
      time: '2:15 PM',
    },
  ]);

  const [activePasses, setActivePasses] = useState<RNActivePass[]>([
    {
      id: 'pass-1',
      title: 'Student Pass',
      validTill: '30 June 2026',
      holderName: RN_USER.name,
      passNumber: `BSRTC-${RN_USER.studentId}`,
    },
  ]);

  const completeLogin = useCallback((mobile: string) => {
    const cleaned = mobile.replace(/\D/g, '').slice(-10) || '9354730602';
    setLoginMobile(cleaned);
    setIsAuthenticated(true);
    setUser((prev) => ({ ...prev, phone: `+91 ${cleaned}` }));
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
  }, []);

  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'hi' : 'en'));
  }, []);

  const updateProfile = useCallback((patch: Partial<RNUserProfile>) => {
    setUser((prev) => ({ ...prev, ...patch }));
  }, []);

  const topUpWallet = useCallback((amount: number) => {
    if (amount <= 0) return;
    setUser((prev) => ({
      ...prev,
      walletBalance: Number((prev.walletBalance + amount).toFixed(2)),
    }));
  }, []);

  const deductWallet = useCallback(
    (amount: number) => {
      if (user.walletBalance < amount) return false;
      setUser((prev) => ({
        ...prev,
        walletBalance: Number(Math.max(0, prev.walletBalance - amount).toFixed(2)),
      }));
      return true;
    },
    [user.walletBalance],
  );

  const earnLoyaltyPoints = useCallback((pts: number) => {
    setUser((prev) => ({ ...prev, loyaltyPoints: prev.loyaltyPoints + pts }));
  }, []);

  const addTicket = useCallback((ticket: RNActiveTicket) => {
    setActiveTickets((prev) => [ticket, ...prev]);
    setUser((prev) => ({ ...prev, tripsCount: prev.tripsCount + 1 }));
  }, []);

  const cancelTicket = useCallback((ticketId: string) => {
    setActiveTickets((prev) => prev.filter((t) => t.ticketId !== ticketId));
  }, []);

  const addPass = useCallback((pass: RNActivePass) => {
    setActivePasses((prev) => [pass, ...prev]);
  }, []);

  const addPaymentMethod = useCallback((title: string, type: 'upi' | 'card') => {
    setSavedPayments((prev) => [
      ...prev,
      {
        id: `pm-${Date.now()}`,
        type,
        title,
        subtitle: type === 'upi' ? 'Instant UPI Autopay' : 'Saved Bank Card',
        isDefault: prev.length === 0,
      },
    ]);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated,
      loginMobile,
      lang,
      user,
      savedPayments,
      activeTickets,
      activePasses,
      biometricEnabled,
      pinEnabled,
      whatsappAlerts,
      busArrivalAlerts,
      setLoginMobile,
      completeLogin,
      logout,
      setLang,
      toggleLang,
      updateProfile,
      topUpWallet,
      deductWallet,
      earnLoyaltyPoints,
      addTicket,
      cancelTicket,
      addPass,
      addPaymentMethod,
      setBiometricEnabled,
      setPinEnabled,
      setWhatsappAlerts,
      setBusArrivalAlerts,
    }),
    [
      isAuthenticated,
      loginMobile,
      lang,
      user,
      savedPayments,
      activeTickets,
      activePasses,
      biometricEnabled,
      pinEnabled,
      whatsappAlerts,
      busArrivalAlerts,
      completeLogin,
      logout,
      toggleLang,
      updateProfile,
      topUpWallet,
      deductWallet,
      earnLoyaltyPoints,
      addTicket,
      cancelTicket,
      addPass,
      addPaymentMethod,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
