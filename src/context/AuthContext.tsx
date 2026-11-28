import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { USER_PROFILE } from '../data/mockData';
import {
  Language,
  NotificationPreferences,
  SavedPaymentMethod,
  SecuritySettings,
  UserProfile,
} from '../types/bus';

const STORAGE_KEY = 'bsrtc_where_is_my_bus_auth_v1';

interface PersistedAuthData {
  isAuthenticated: boolean;
  loginMobile: string;
  whatsappOptIn: boolean;
  lang: Language;
  user: UserProfile;
  savedPayments: SavedPaymentMethod[];
  notificationPrefs: NotificationPreferences;
  security: SecuritySettings;
  favoriteBusIds: string[];
}

const DEFAULT_USER: UserProfile = {
  name: USER_PROFILE.name,
  location: USER_PROFILE.location,
  locationHi: USER_PROFILE.locationHi,
  tier: USER_PROFILE.tier,
  phone: USER_PROFILE.phone,
  otpPhoneDisplay: USER_PROFILE.otpPhoneDisplay,
  email: USER_PROFILE.email,
  college: USER_PROFILE.college,
  studentId: USER_PROFILE.studentId,
  gender: 'Male',
  tripsCount: USER_PROFILE.tripsCount,
  walletBalance: parseFloat(USER_PROFILE.walletBalance) || 120.5,
  loyaltyPoints: USER_PROFILE.loyaltyPoints,
  appVersion: USER_PROFILE.appVersion,
};

const DEFAULT_PAYMENTS: SavedPaymentMethod[] = [
  {
    id: 'pm-upi-1',
    type: 'upi',
    title: 'rahulkumar@okaxis',
    subtitle: 'Google Pay / Popular UPI Apps',
    isDefault: true,
  },
  {
    id: 'pm-phonepe-1',
    type: 'phonepe',
    title: 'PhonePe UPI',
    subtitle: '9354730602@ybl',
    isDefault: false,
  },
  {
    id: 'pm-card-1',
    type: 'card',
    title: 'RuPay Debit •••• 4582',
    subtitle: 'State Bank of India',
    isDefault: false,
  },
];

const DEFAULT_NOTIFICATION_PREFS: NotificationPreferences = {
  busArrivalAlerts: true,
  bookingSms: true,
  whatsappUpdates: true,
  promotions: true,
};

const DEFAULT_SECURITY: SecuritySettings = {
  biometricEnabled: true,
  pinEnabled: false,
  securityPin: '1234',
};

const DEFAULT_PERSISTED: PersistedAuthData = {
  isAuthenticated: false,
  loginMobile: '9354730602',
  whatsappOptIn: true,
  lang: 'en',
  user: DEFAULT_USER,
  savedPayments: DEFAULT_PAYMENTS,
  notificationPrefs: DEFAULT_NOTIFICATION_PREFS,
  security: DEFAULT_SECURITY,
  favoriteBusIds: [],
};

function loadInitialAuthState(): PersistedAuthData {
  if (typeof window === 'undefined') return DEFAULT_PERSISTED;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED;
    const parsed = JSON.parse(raw) as Partial<PersistedAuthData>;
    return {
      isAuthenticated: Boolean(parsed.isAuthenticated),
      loginMobile:
        typeof parsed.loginMobile === 'string' && parsed.loginMobile.length === 10
          ? parsed.loginMobile
          : DEFAULT_PERSISTED.loginMobile,
      whatsappOptIn:
        typeof parsed.whatsappOptIn === 'boolean'
          ? parsed.whatsappOptIn
          : DEFAULT_PERSISTED.whatsappOptIn,
      lang: parsed.lang === 'hi' ? 'hi' : 'en',
      user: { ...DEFAULT_USER, ...(parsed.user || {}) },
      savedPayments:
        Array.isArray(parsed.savedPayments) && parsed.savedPayments.length > 0
          ? parsed.savedPayments
          : DEFAULT_PAYMENTS,
      notificationPrefs: {
        ...DEFAULT_NOTIFICATION_PREFS,
        ...(parsed.notificationPrefs || {}),
      },
      security: { ...DEFAULT_SECURITY, ...(parsed.security || {}) },
      favoriteBusIds: Array.isArray(parsed.favoriteBusIds) ? parsed.favoriteBusIds : [],
    };
  } catch {
    return DEFAULT_PERSISTED;
  }
}

export interface AuthContextValue {
  isAuthenticated: boolean;
  loginMobile: string;
  otpPhoneDisplay: string;
  whatsappOptIn: boolean;
  lang: Language;
  user: UserProfile;
  savedPayments: SavedPaymentMethod[];
  notificationPrefs: NotificationPreferences;
  security: SecuritySettings;
  favoriteBusIds: string[];
  setLoginMobile: (mobile: string) => void;
  setWhatsappOptIn: (enabled: boolean) => void;
  requestOtp: (mobile: string) => void;
  completeLogin: (mobile?: string) => void;
  logout: () => void;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  updateProfile: (patch: Partial<UserProfile>) => void;
  topUpWallet: (amount: number) => void;
  deductWallet: (amount: number) => boolean;
  refundToWallet: (amount: number) => void;
  earnLoyaltyPoints: (points: number) => void;
  incrementTrips: () => void;
  addPaymentMethod: (method: Omit<SavedPaymentMethod, 'id'>) => void;
  setDefaultPaymentMethod: (id: string) => void;
  removePaymentMethod: (id: string) => void;
  updateNotificationPrefs: (patch: Partial<NotificationPreferences>) => void;
  updateSecurity: (patch: Partial<SecuritySettings>) => void;
  toggleFavoriteBus: (busId: string) => void;
  resetSessionForCompanion: (authenticated: boolean) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PersistedAuthData>(loadInitialAuthState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const setLoginMobile = useCallback((mobile: string) => {
    const cleaned = mobile.replace(/\D/g, '').slice(-10);
    setState((prev) => ({ ...prev, loginMobile: cleaned }));
  }, []);

  const setWhatsappOptIn = useCallback((enabled: boolean) => {
    setState((prev) => ({
      ...prev,
      whatsappOptIn: enabled,
      notificationPrefs: { ...prev.notificationPrefs, whatsappUpdates: enabled },
    }));
  }, []);

  const requestOtp = useCallback((mobile: string) => {
    const cleaned = mobile.replace(/\D/g, '').slice(-10);
    setState((prev) => ({
      ...prev,
      loginMobile: cleaned || prev.loginMobile,
    }));
  }, []);

  const completeLogin = useCallback((mobile?: string) => {
    setState((prev) => {
      const cleaned = (mobile ?? prev.loginMobile).replace(/\D/g, '').slice(-10) || '9354730602';
      const formatted = `+91 ${cleaned}`;
      return {
        ...prev,
        isAuthenticated: true,
        loginMobile: cleaned,
        user: {
          ...prev.user,
          phone: formatted,
          otpPhoneDisplay: formatted,
        },
      };
    });
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
  }, []);

  const setLang = useCallback((lang: Language) => {
    setState((prev) => ({ ...prev, lang }));
  }, []);

  const toggleLang = useCallback(() => {
    setState((prev) => ({ ...prev, lang: prev.lang === 'en' ? 'hi' : 'en' }));
  }, []);

  const updateProfile = useCallback((patch: Partial<UserProfile>) => {
    setState((prev) => ({
      ...prev,
      user: { ...prev.user, ...patch },
    }));
  }, []);

  const topUpWallet = useCallback((amount: number) => {
    if (amount <= 0) return;
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        walletBalance: Number((prev.user.walletBalance + amount).toFixed(2)),
      },
    }));
  }, []);

  const deductWallet = useCallback(
    (amount: number) => {
      if (state.user.walletBalance < amount) return false;
      setState((prev) => ({
        ...prev,
        user: {
          ...prev.user,
          walletBalance: Number(Math.max(0, prev.user.walletBalance - amount).toFixed(2)),
        },
      }));
      return true;
    },
    [state.user.walletBalance],
  );

  const refundToWallet = useCallback((amount: number) => {
    if (amount <= 0) return;
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        walletBalance: Number((prev.user.walletBalance + amount).toFixed(2)),
      },
    }));
  }, []);

  const earnLoyaltyPoints = useCallback((points: number) => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        loyaltyPoints: prev.user.loyaltyPoints + points,
      },
    }));
  }, []);

  const incrementTrips = useCallback(() => {
    setState((prev) => ({
      ...prev,
      user: {
        ...prev.user,
        tripsCount: prev.user.tripsCount + 1,
      },
    }));
  }, []);

  const addPaymentMethod = useCallback((method: Omit<SavedPaymentMethod, 'id'>) => {
    setState((prev) => {
      const nextId = `pm-${Date.now()}`;
      const existing = method.isDefault
        ? prev.savedPayments.map((p) => ({ ...p, isDefault: false }))
        : prev.savedPayments;
      return {
        ...prev,
        savedPayments: [...existing, { ...method, id: nextId }],
      };
    });
  }, []);

  const setDefaultPaymentMethod = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedPayments: prev.savedPayments.map((p) => ({ ...p, isDefault: p.id === id })),
    }));
  }, []);

  const removePaymentMethod = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      savedPayments: prev.savedPayments.filter((p) => p.id !== id),
    }));
  }, []);

  const updateNotificationPrefs = useCallback((patch: Partial<NotificationPreferences>) => {
    setState((prev) => ({
      ...prev,
      whatsappOptIn:
        typeof patch.whatsappUpdates === 'boolean' ? patch.whatsappUpdates : prev.whatsappOptIn,
      notificationPrefs: { ...prev.notificationPrefs, ...patch },
    }));
  }, []);

  const updateSecurity = useCallback((patch: Partial<SecuritySettings>) => {
    setState((prev) => ({
      ...prev,
      security: { ...prev.security, ...patch },
    }));
  }, []);

  const toggleFavoriteBus = useCallback((busId: string) => {
    setState((prev) => ({
      ...prev,
      favoriteBusIds: prev.favoriteBusIds.includes(busId)
        ? prev.favoriteBusIds.filter((id) => id !== busId)
        : [...prev.favoriteBusIds, busId],
    }));
  }, []);

  const resetSessionForCompanion = useCallback((authenticated: boolean) => {
    setState((prev) => ({ ...prev, isAuthenticated: authenticated }));
  }, []);

  const otpPhoneDisplay = useMemo(() => {
    const cleaned = state.loginMobile.replace(/\D/g, '').slice(-10);
    return cleaned.length === 10 ? `+91 ${cleaned}` : state.user.otpPhoneDisplay;
  }, [state.loginMobile, state.user.otpPhoneDisplay]);

  const value = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: state.isAuthenticated,
      loginMobile: state.loginMobile,
      otpPhoneDisplay,
      whatsappOptIn: state.whatsappOptIn,
      lang: state.lang,
      user: state.user,
      savedPayments: state.savedPayments,
      notificationPrefs: state.notificationPrefs,
      security: state.security,
      favoriteBusIds: state.favoriteBusIds,
      setLoginMobile,
      setWhatsappOptIn,
      requestOtp,
      completeLogin,
      logout,
      setLang,
      toggleLang,
      updateProfile,
      topUpWallet,
      deductWallet,
      refundToWallet,
      earnLoyaltyPoints,
      incrementTrips,
      addPaymentMethod,
      setDefaultPaymentMethod,
      removePaymentMethod,
      updateNotificationPrefs,
      updateSecurity,
      toggleFavoriteBus,
      resetSessionForCompanion,
    }),
    [
      state,
      otpPhoneDisplay,
      setLoginMobile,
      setWhatsappOptIn,
      requestOtp,
      completeLogin,
      logout,
      setLang,
      toggleLang,
      updateProfile,
      topUpWallet,
      deductWallet,
      refundToWallet,
      earnLoyaltyPoints,
      incrementTrips,
      addPaymentMethod,
      setDefaultPaymentMethod,
      removePaymentMethod,
      updateNotificationPrefs,
      updateSecurity,
      toggleFavoriteBus,
      resetSessionForCompanion,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
