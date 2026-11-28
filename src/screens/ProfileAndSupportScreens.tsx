import React, { useState } from 'react';
import {
  Award,
  Bell,
  Briefcase,
  Bus,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Fingerprint,
  Globe,
  HelpCircle,
  KeyRound,
  Lock,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  PhoneCall,
  Plus,
  Search,
  Send,
  Settings,
  Shield,
  ShieldCheck,
  Sparkles,
  Ticket,
  Trash2,
  User,
  Wallet,
} from 'lucide-react';
import { SUPPORT_FAQS } from '../data/mockData';
import { NotificationItem, PaymentMethodType, ScreenRoute } from '../types/bus';
import { StatusHeader } from '../components/common/StatusHeader';
import { InAppOverlay } from '../components/common/InAppOverlay';
import { useAuth } from '../context/AuthContext';

/* ─────────────────────────── PROFILE SCREEN ─────────────────────────── */
export const ProfileScreen: React.FC<{
  tripsCount: number;
  onNavigate: (s: ScreenRoute) => void;
  onLogout: () => void;
}> = ({ tripsCount, onNavigate, onLogout }) => {
  const { user, lang } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const initials =
    user.name
      .split(' ')
      .filter(Boolean)
      .map((p) => p[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'RK';

  const menuItems = [
    {
      title: lang === 'hi' ? 'व्यक्तिगत जानकारी' : 'Personal Information',
      sub: 'Manage your personal details',
      icon: <User size={17} />,
      onClick: () => onNavigate('profile-personal'),
    },
    {
      title: lang === 'hi' ? 'भुगतान के तरीके' : 'Payment Methods',
      sub: `Wallet ₹${user.walletBalance.toFixed(0)} · UPI & Cards`,
      icon: <CreditCard size={17} />,
      onClick: () => onNavigate('profile-payment'),
    },
    {
      title: lang === 'hi' ? 'सुरक्षा' : 'Security',
      sub: 'PIN, Biometrics & Privacy',
      icon: <Shield size={17} />,
      onClick: () => onNavigate('profile-security'),
    },
    {
      title: lang === 'hi' ? 'सूचनाएँ' : 'Notifications',
      sub: 'Manage your alert preferences',
      icon: <Bell size={17} />,
      onClick: () => onNavigate('profile-notifications'),
    },
    {
      title: lang === 'hi' ? 'सेटिंग्स' : 'Settings',
      sub: 'App preferences & language',
      icon: <Settings size={17} />,
      onClick: () => onNavigate('profile-settings'),
    },
    {
      title: lang === 'hi' ? 'सहायता और समर्थन' : 'Help & Support',
      sub: 'FAQs, Contact Support',
      icon: <HelpCircle size={17} />,
      onClick: () => onNavigate('help-support'),
    },
    {
      title: lang === 'hi' ? 'लॉग आउट' : 'Logout',
      sub: 'Sign out from your account',
      icon: <LogOut size={17} />,
      onClick: () => setShowLogoutConfirm(true),
    },
  ];

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6 relative">
      {/* Profile Hero Card */}
      <div className="bg-white pb-4 rounded-b-3xl shadow-xs">
        <div className="px-4 pt-4">
          <div className="rounded-3xl bg-gradient-to-br from-[#EFEAF8] via-white to-[#EDE8F6] border border-[#E5DFF3] p-4 flex items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#FDBA74] to-[#6366F1] border-4 border-white shadow-md flex items-center justify-center text-white text-2xl font-extrabold shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <h1 className="text-lg font-extrabold text-[#1A1625] truncate">{user.name}</h1>
              <p className="text-xs text-[#7A7588] flex items-center gap-1 mt-0.5">
                <MapPin size={12} />
                <span>{lang === 'hi' ? user.locationHi : user.location}</span>
              </p>
              <span className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 rounded-full bg-white border border-[#E5DFF3] text-xs font-bold text-[#521C8E] shadow-xs">
                <Award size={14} />
                <span>{user.tier}</span>
              </span>
            </div>
          </div>
        </div>

        {/* 3 Stats Strip */}
        <div className="px-4 mt-3">
          <div className="bg-white rounded-2xl border border-[#ECE8F4] p-2.5 grid grid-cols-3 divide-x divide-slate-100">
            <div className="flex items-center gap-2 px-1">
              <div className="w-8 h-8 rounded-lg bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center shrink-0">
                <Briefcase size={15} />
              </div>
              <div>
                <p className="text-[10px] text-[#7A7588]">My Trip</p>
                <p className="text-xs font-extrabold text-[#521C8E] tabular-nums">{tripsCount}</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('profile-payment')}
              className="flex items-center gap-2 px-2 text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center shrink-0">
                <Wallet size={15} />
              </div>
              <div>
                <p className="text-[10px] text-[#7A7588]">Wallet Balance</p>
                <p className="text-xs font-extrabold text-[#521C8E] tabular-nums">
                  ₹{user.walletBalance.toFixed(2)}
                </p>
              </div>
            </button>

            <div className="flex items-center gap-2 px-2">
              <div className="w-8 h-8 rounded-lg bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center shrink-0">
                <Award size={15} />
              </div>
              <div>
                <p className="text-[10px] text-[#7A7588]">Loyalty Points</p>
                <p className="text-xs font-extrabold text-[#521C8E] tabular-nums">
                  {user.loyaltyPoints}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Card */}
      <div className="px-4 mt-4">
        <div className="bg-white rounded-3xl border border-[#ECE8F4] shadow-xs divide-y divide-slate-100">
          {menuItems.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={item.onClick}
              className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-[#FAF8FE] transition-colors first:rounded-t-3xl last:rounded-b-3xl"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1A1625]">{item.title}</p>
                  <p className="text-[11px] text-[#7A7588]">{item.sub}</p>
                </div>
              </div>
              <ChevronRight size={16} className="text-[#8A8696]" />
            </button>
          ))}
        </div>
      </div>

      <p className="text-center text-xs text-[#8A8696] mt-4">App Version {user.appVersion}</p>

      {/* In-App Logout Confirmation Modal */}
      <InAppOverlay
        open={showLogoutConfirm}
        onClose={() => !loggingOut && setShowLogoutConfirm(false)}
        variant="center"
      >
        <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border border-[#ECE8F4]">
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center">
            <LogOut size={26} />
          </div>
          <h3 className="text-lg font-extrabold text-[#1A1625] mb-1">
            Logout from Where Is My Bus?
          </h3>
          <p className="text-xs text-[#7A7588] mb-5 leading-relaxed">
            You will be returned to the login screen and will need OTP verification to sign back
            in.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={loggingOut}
              onClick={() => setShowLogoutConfirm(false)}
              className="py-3 px-4 rounded-full border border-[#E5DFF3] text-[#1A1625] font-semibold text-sm hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={loggingOut}
              onClick={() => {
                setLoggingOut(true);
                setTimeout(() => {
                  setLoggingOut(false);
                  setShowLogoutConfirm(false);
                  onLogout();
                }, 400);
              }}
              className="py-3 px-4 rounded-full bg-[#DC2626] text-white font-semibold text-sm hover:bg-red-700 shadow-md disabled:opacity-75"
            >
              {loggingOut ? 'Signing out...' : 'Yes, Logout'}
            </button>
          </div>
        </div>
      </InAppOverlay>
    </div>
  );
};

/* ─────────────────────────── PROFILE · PERSONAL INFO ─────────────────────────── */
export const ProfilePersonalScreen: React.FC<{
  onBack: () => void;
  onNotifications: () => void;
  onSavedToast?: (msg: string) => void;
}> = ({ onBack, onNotifications, onSavedToast }) => {
  const { user, updateProfile } = useAuth();
  const [name, setName] = useState(user.name);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [location, setLocation] = useState(user.location);
  const [college, setCollege] = useState(user.college);
  const [studentId, setStudentId] = useState(user.studentId);
  const [gender, setGender] = useState<'Male' | 'Female'>(user.gender);
  const [savedBanner, setSavedBanner] = useState(false);

  const handleSave = () => {
    const cleanedPhone = phone.replace(/\D/g, '').slice(-10);
    const formattedPhone = cleanedPhone.length === 10 ? `+91 ${cleanedPhone}` : user.phone;
    updateProfile({
      name: name.trim() || user.name,
      phone: formattedPhone,
      otpPhoneDisplay: formattedPhone,
      email: email.trim() || user.email,
      location: location.trim() || user.location,
      college: college.trim() || user.college,
      studentId: studentId.trim() || user.studentId,
      gender,
    });
    setSavedBanner(true);
    onSavedToast?.('Personal details saved across your account');
    setTimeout(() => setSavedBanner(false), 2400);
  };

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-8">
      <StatusHeader
        title="Personal Information"
        subtitle="Manage your BSRTC commuter profile"
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-4">
        {savedBanner && (
          <div className="rounded-2xl bg-[#ECFDF5] border border-[#BBF7D0] px-3.5 py-2.5 text-xs font-bold text-[#16A34A] flex items-center gap-2">
            <Check size={15} />
            <span>Profile updated and synced across tickets &amp; e-Pass.</span>
          </div>
        )}

        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs space-y-3">
          <div>
            <label className="block text-xs font-medium text-[#5C5868] mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] text-sm font-medium text-[#1A1625] focus:outline-none focus:border-[#521C8E]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C5868] mb-1">Mobile Number</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] text-sm font-medium text-[#1A1625] tabular-nums focus:outline-none focus:border-[#521C8E]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C5868] mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] text-sm font-medium text-[#1A1625] focus:outline-none focus:border-[#521C8E]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C5868] mb-1">City / Zone</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] text-sm font-medium text-[#1A1625] focus:outline-none focus:border-[#521C8E]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#5C5868] mb-1.5">Gender</label>
            <div className="grid grid-cols-2 gap-2.5">
              {(['Male', 'Female'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGender(g)}
                  className={`py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                    gender === g
                      ? 'bg-[#F5F1FB] border-[#521C8E] text-[#521C8E]'
                      : 'bg-white border-[#ECE8F4] text-[#5C5868]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div>
              <label className="block text-xs font-medium text-[#5C5868] mb-1">Institution</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E5DFF3] text-xs font-medium text-[#1A1625]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#5C5868] mb-1">Student ID</label>
              <input
                type="text"
                value={studentId}
                onChange={(e) => setStudentId(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E5DFF3] text-xs font-mono text-[#1A1625]"
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="w-full py-3.5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-bold text-sm shadow-lg"
        >
          Save Personal Details
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────── PROFILE · PAYMENT & WALLET ─────────────────────────── */
export const ProfilePaymentScreen: React.FC<{
  onBack: () => void;
  onNotifications: () => void;
  onToast?: (msg: string) => void;
}> = ({ onBack, onNotifications, onToast }) => {
  const { user, savedPayments, topUpWallet, addPaymentMethod, setDefaultPaymentMethod, removePaymentMethod } =
    useAuth();
  const [newType, setNewType] = useState<PaymentMethodType>('upi');
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [adding, setAdding] = useState(false);

  const handleAdd = () => {
    const cleanTitle = newTitle.trim();
    if (!cleanTitle) return;
    addPaymentMethod({
      type: newType,
      title: cleanTitle,
      subtitle: newSubtitle.trim() || (newType === 'upi' ? 'Instant UPI Autopay' : 'Saved Bank Card'),
      isDefault: savedPayments.length === 0,
    });
    setNewTitle('');
    setNewSubtitle('');
    setAdding(false);
    onToast?.('Payment method saved');
  };

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-8">
      <StatusHeader
        title="Payment & Wallet"
        subtitle="Manage BSRTC Wallet, UPI & Cards"
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-4">
        {/* BSRTC Wallet Card */}
        <div className="rounded-3xl bg-gradient-to-br from-[#521C8E] to-[#3B1169] text-white p-5 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-white/80">BSRTC Digital Wallet</p>
              <p className="text-2xl font-extrabold mt-1 tabular-nums">
                ₹{user.walletBalance.toFixed(2)}
              </p>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-white/15 flex items-center justify-center">
              <Wallet size={22} />
            </div>
          </div>

          <p className="text-[11px] text-white/80 mt-3 mb-2">Instant Top-Up</p>
          <div className="grid grid-cols-3 gap-2">
            {[100, 200, 500].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => {
                  topUpWallet(amt);
                  onToast?.(`₹${amt} added to BSRTC Wallet`);
                }}
                className="py-2 rounded-full bg-white text-[#521C8E] text-xs font-extrabold hover:bg-[#F5F1FB] tabular-nums"
              >
                + ₹{amt}
              </button>
            ))}
          </div>
        </div>

        {/* Saved Payment Methods */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-[#1A1625]">Saved Payment Methods</h2>
            <button
              type="button"
              onClick={() => setAdding(!adding)}
              className="text-xs font-bold text-[#521C8E] flex items-center gap-1"
            >
              <Plus size={14} />
              <span>{adding ? 'Close' : 'Add New'}</span>
            </button>
          </div>

          {adding && (
            <div className="p-3 rounded-2xl bg-[#FAF8FE] border border-[#E5DFF3] space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                {(['upi', 'card'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setNewType(t)}
                    className={`py-2 rounded-xl border text-xs font-bold ${
                      newType === t
                        ? 'bg-[#521C8E] text-white border-[#521C8E]'
                        : 'bg-white text-[#5C5868] border-[#E5DFF3]'
                    }`}
                  >
                    {t === 'upi' ? 'UPI ID' : 'Debit / Credit Card'}
                  </button>
                ))}
              </div>
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder={newType === 'upi' ? 'e.g. rahul@ybl' : 'e.g. HDFC Visa •••• 1120'}
                className="w-full px-3 py-2 rounded-xl border border-[#E5DFF3] bg-white text-xs focus:outline-none focus:border-[#521C8E]"
              />
              <input
                type="text"
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                placeholder="Label (optional)"
                className="w-full px-3 py-2 rounded-xl border border-[#E5DFF3] bg-white text-xs focus:outline-none focus:border-[#521C8E]"
              />
              <button
                type="button"
                onClick={handleAdd}
                className="w-full py-2.5 rounded-full bg-[#521C8E] text-white text-xs font-bold"
              >
                Save Payment Method
              </button>
            </div>
          )}

          <div className="divide-y divide-slate-100">
            {savedPayments.map((pm) => (
              <div key={pm.id} className="py-3 flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-extrabold text-[#1A1625]">{pm.title}</p>
                  <p className="text-[11px] text-[#7A7588]">{pm.subtitle}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {pm.isDefault ? (
                    <span className="px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#16A34A] text-[10px] font-bold">
                      Primary
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setDefaultPaymentMethod(pm.id);
                        onToast?.(`${pm.title} set as primary`);
                      }}
                      className="px-2.5 py-1 rounded-full border border-[#E5DFF3] text-[#521C8E] text-[10px] font-bold"
                    >
                      Set Default
                    </button>
                  )}
                  {savedPayments.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removePaymentMethod(pm.id)}
                      aria-label={`Remove ${pm.title}`}
                      className="p-1.5 rounded-full text-[#8A8696] hover:text-[#DC2626]"
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────── PROFILE · SECURITY & PIN ─────────────────────────── */
export const ProfileSecurityScreen: React.FC<{
  onBack: () => void;
  onNotifications: () => void;
  onLogout: () => void;
  onToast?: (msg: string) => void;
}> = ({ onBack, onNotifications, onLogout, onToast }) => {
  const { user, security, updateSecurity } = useAuth();
  const [newPin, setNewPin] = useState(security.securityPin);

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-8">
      <StatusHeader
        title="Security & Privacy"
        subtitle="Protect your wallet & active tickets"
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-4">
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs space-y-3">
          <div className="flex items-center justify-between py-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center">
                <Fingerprint size={18} />
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#1A1625]">Biometric / Fingerprint Lock</p>
                <p className="text-[11px] text-[#7A7588]">Required before wallet checkout</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                updateSecurity({ biometricEnabled: !security.biometricEnabled })
              }
              className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                security.biometricEnabled ? 'bg-[#521C8E]' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  security.biometricEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center">
                <KeyRound size={18} />
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#1A1625]">4-Digit App PIN</p>
                <p className="text-[11px] text-[#7A7588]">Lock ticket cancellation &amp; profile</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => updateSecurity({ pinEnabled: !security.pinEnabled })}
              className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
                security.pinEnabled ? 'bg-[#521C8E]' : 'bg-slate-300'
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  security.pinEnabled ? 'translate-x-5' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {security.pinEnabled && (
            <div className="pt-2 flex items-center gap-2">
              <input
                type="password"
                maxLength={4}
                value={newPin}
                onChange={(e) => setNewPin(e.target.value.replace(/\D/g, '').slice(0, 4))}
                placeholder="4-digit PIN"
                className="flex-1 px-3 py-2 rounded-xl border border-[#E5DFF3] text-xs font-mono tracking-widest"
              />
              <button
                type="button"
                onClick={() => {
                  if (newPin.length === 4) {
                    updateSecurity({ securityPin: newPin });
                    onToast?.('Security PIN updated');
                  }
                }}
                className="px-4 py-2 rounded-full bg-[#521C8E] text-white text-xs font-bold"
              >
                Update PIN
              </button>
            </div>
          )}
        </div>

        <div className="rounded-3xl bg-[#F5F1FB] border border-[#DDD6FE] p-4 flex items-start gap-3">
          <ShieldCheck size={20} className="text-[#521C8E] shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-extrabold text-[#521C8E]">2-Step SMS OTP Active</p>
            <p className="text-[11px] text-[#5C5868] mt-0.5 leading-relaxed">
              Verified on <strong>{user.phone}</strong>. Sign-in requires a 6-digit OTP code.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onLogout}
          className="w-full py-3.5 rounded-full border border-[#DC2626] text-[#DC2626] font-bold text-sm hover:bg-red-50 flex items-center justify-center gap-2"
        >
          <LogOut size={16} />
          <span>Sign Out of Device</span>
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────── PROFILE · NOTIFICATION PREFS ─────────────────────────── */
export const ProfileNotificationPrefsScreen: React.FC<{
  onBack: () => void;
  onOpenInbox: () => void;
}> = ({ onBack, onOpenInbox }) => {
  const { notificationPrefs, updateNotificationPrefs } = useAuth();

  const items: {
    key: keyof typeof notificationPrefs;
    title: string;
    sub: string;
  }[] = [
    {
      key: 'busArrivalAlerts',
      title: 'Live Bus Arrival Alerts',
      sub: 'Notify 10 mins before bus reaches your boarding stop',
    },
    {
      key: 'bookingSms',
      title: 'Ticket & Refund SMS',
      sub: 'Instant QR ticket links and cancellation receipts',
    },
    {
      key: 'whatsappUpdates',
      title: 'WhatsApp Ride Updates',
      sub: 'Platform bay & conductor live contact on WhatsApp',
    },
    {
      key: 'promotions',
      title: 'BSRTC Coupons & Offers',
      sub: 'SAVE50 & Pink Bus seasonal pass announcements',
    },
  ];

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-8">
      <StatusHeader
        title="Alert Preferences"
        subtitle="Control how BSRTC notifies you"
        onBack={onBack}
        onNotifications={onOpenInbox}
      />

      <div className="px-4 mt-2 space-y-4">
        <div className="bg-white rounded-3xl border border-[#ECE8F4] shadow-xs divide-y divide-slate-100">
          {items.map((item) => {
            const active = notificationPrefs[item.key];
            return (
              <div key={item.key} className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-extrabold text-[#1A1625]">{item.title}</p>
                  <p className="text-[11px] text-[#7A7588] mt-0.5">{item.sub}</p>
                </div>
                <button
                  type="button"
                  onClick={() => updateNotificationPrefs({ [item.key]: !active })}
                  className={`w-11 h-6 rounded-full p-0.5 transition-colors shrink-0 ${
                    active ? 'bg-[#521C8E]' : 'bg-slate-300'
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      active ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onOpenInbox}
          className="w-full py-3.5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
        >
          <Bell size={16} />
          <span>Open Notification Inbox</span>
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────── PROFILE · APP SETTINGS ─────────────────────────── */
export const ProfileSettingsScreen: React.FC<{
  onBack: () => void;
  onNotifications: () => void;
  onToast?: (msg: string) => void;
}> = ({ onBack, onNotifications, onToast }) => {
  const { lang, setLang, notificationPrefs, updateNotificationPrefs, user } = useAuth();

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-8">
      <StatusHeader
        title="App Settings"
        subtitle="Language & offline experience"
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-4">
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-xs font-extrabold text-[#521C8E]">
            <Globe size={15} />
            <span>App Language / भाषा</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                { code: 'en', label: 'English' },
                { code: 'hi', label: 'हिन्दी (Hindi)' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.code}
                type="button"
                onClick={() => {
                  setLang(opt.code);
                  onToast?.(`Language switched to ${opt.label}`);
                }}
                className={`py-2.5 rounded-xl border text-xs font-bold transition-colors ${
                  lang === opt.code
                    ? 'bg-[#521C8E] text-white border-[#521C8E]'
                    : 'bg-[#FAF8FE] text-[#1A1625] border-[#E5DFF3]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center">
              <Sparkles size={17} />
            </div>
            <div>
              <p className="text-xs font-extrabold text-[#1A1625]">WhatsApp Bus Arrival Alerts</p>
              <p className="text-[11px] text-[#7A7588]">Instant alerts for {user.location}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              updateNotificationPrefs({ whatsappUpdates: !notificationPrefs.whatsappUpdates })
            }
            className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
              notificationPrefs.whatsappUpdates ? 'bg-[#521C8E]' : 'bg-slate-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                notificationPrefs.whatsappUpdates ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onToast?.('Offline map & stop cache refreshed')}
          className="w-full py-3 rounded-full border border-[#E5DFF3] bg-white text-[#521C8E] text-xs font-bold hover:bg-[#FAF8FE]"
        >
          Refresh Offline Patna Route Cache
        </button>

        <p className="text-center text-xs text-[#8A8696] flex items-center justify-center gap-1.5">
          <Lock size={12} />
          <span>BSRTC Where Is My Bus · v{user.appVersion}</span>
        </p>
      </div>
    </div>
  );
};

/* ─────────────────────────── HELP & SUPPORT ─────────────────────────── */
export const HelpSupportScreen: React.FC<{
  onBack: () => void;
  onNotifications: () => void;
}> = ({ onBack, onNotifications }) => {
  const { user } = useAuth();
  const firstName = user.name.split(' ')[0] || 'Commuter';
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Ticket Issues');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [supportReply, setSupportReply] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [messages, setMessages] = useState([
    {
      from: 'agent',
      text: `Namaste ${firstName}! BSRTC Support online. How can we assist your ride?`,
    },
  ]);

  const cards = [
    {
      title: 'Ticket Issues',
      sub: 'QR ticket, booking and refunds',
      icon: <Ticket size={24} />,
    },
    {
      title: 'Bus Tracking Issue',
      sub: 'Live Location and ETA problems',
      icon: <Bus size={24} />,
    },
    {
      title: 'Payment Issues',
      sub: 'Failed or pending payments',
      icon: <CreditCard size={24} />,
    },
    {
      title: 'Account Issues',
      sub: 'Login, OTP and profile help',
      icon: <User size={24} />,
    },
  ].filter((c) => c.title.toLowerCase().includes(query.toLowerCase()));

  const faqs = SUPPORT_FAQS[activeCategory] || [];

  const handleSendChat = () => {
    const trimmed = chatInput.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { from: 'user', text: trimmed }]);
    setChatInput('');
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          from: 'agent',
          text: 'Thanks! We checked BSRTC Patna dispatch logs — your ticket/bus route is active and verified.',
        },
      ]);
    }, 550);
  };

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6 relative">
      <StatusHeader
        title="Help and Support"
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-4">
        <div className="flex items-center gap-2.5 bg-[#F2EFF8] rounded-2xl px-3.5 py-2.5">
          <Search size={17} className="text-[#7A7588]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="What would you like to find?"
            className="w-full bg-transparent text-xs text-[#1A1625] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {cards.map((c) => {
            const active = activeCategory === c.title;
            return (
              <button
                key={c.title}
                type="button"
                onClick={() => {
                  setActiveCategory(c.title);
                  setOpenFaqIdx(0);
                  setSupportReply(null);
                }}
                className={`bg-white rounded-3xl p-4 text-center border transition-all ${
                  active
                    ? 'border-[#521C8E] shadow-md'
                    : 'border-[#ECE8F4] hover:border-[#521C8E]/40'
                }`}
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center mb-2.5">
                  {c.icon}
                </div>
                <p className="text-sm font-bold text-[#521C8E] leading-tight">{c.title}</p>
                <p className="text-[11px] text-[#7A7588] mt-1 leading-snug">{c.sub}</p>
              </button>
            );
          })}
        </div>

        {/* Expandable FAQs for Active Category */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] space-y-2">
          <h3 className="text-xs font-extrabold text-[#521C8E]">{activeCategory} · FAQs</h3>
          {faqs.map((faq, idx) => {
            const expanded = openFaqIdx === idx;
            return (
              <div key={faq.q} className="border-t border-slate-100 pt-2">
                <button
                  type="button"
                  onClick={() => setOpenFaqIdx(expanded ? null : idx)}
                  className="w-full flex items-center justify-between gap-2 text-left text-xs font-bold text-[#1A1625]"
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={14}
                    className={`shrink-0 transition-transform ${expanded ? 'rotate-180' : ''}`}
                  />
                </button>
                {expanded && (
                  <p className="text-[11px] text-[#5C5868] mt-1.5 leading-relaxed">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>

        {supportReply && (
          <div className="bg-[#F3EEFA] rounded-2xl p-3 text-xs text-[#521C8E] font-medium">
            {supportReply}
          </div>
        )}

        <div>
          <h2 className="text-sm font-bold text-[#1A1625] mb-2.5">Contact Support</h2>
          <div className="bg-white rounded-3xl border border-[#ECE8F4] divide-y divide-slate-100">
            {[
              {
                title: 'Call Support',
                sub: '24X7 Bus Helpline',
                icon: <PhoneCall size={16} />,
                action: () =>
                  setSupportReply('BSRTC 24x7 Toll-Free Helpline: 1800-345-6191'),
              },
              {
                title: 'Live Chat',
                sub: 'Connect with support executive',
                icon: <MessageSquare size={16} />,
                action: () => setChatOpen(true),
              },
              {
                title: 'Email Support',
                sub: 'Support@busbihar.in',
                icon: <Mail size={16} />,
                action: () => setSupportReply('Email ticket opened for Support@busbihar.in'),
              },
              {
                title: 'WhatsApp Support',
                sub: 'Instant assistance',
                icon: <MessageCircle size={16} />,
                action: () =>
                  setSupportReply('BSRTC Official WhatsApp Bot connected on +91 9123500256.'),
              },
            ].map((row) => (
              <button
                key={row.title}
                type="button"
                onClick={row.action}
                className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-[#FAF8FE]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F5F1FB] text-[#521C8E] flex items-center justify-center">
                    {row.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#1A1625]">{row.title}</p>
                    <p className="text-[11px] text-[#7A7588]">{row.sub}</p>
                  </div>
                </div>
                <ChevronRight size={15} className="text-[#8A8696]" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Chat Drawer */}
      <InAppOverlay open={chatOpen} onClose={() => setChatOpen(false)} variant="sheet">
        <div className="bg-white rounded-t-3xl w-full p-4 pb-6 shadow-2xl">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-sm font-extrabold text-[#521C8E]">BSRTC Live Support</h3>
              <p className="text-[10px] text-[#16A34A] font-semibold">
                • Executive Rahul S. Online
              </p>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="p-1.5 rounded-full hover:bg-slate-100 text-xs font-bold text-[#5C5868]"
            >
              ✕
            </button>
          </div>

          <div className="py-3 space-y-2.5 max-h-60 overflow-y-auto no-scrollbar">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[82%] px-3 py-2 rounded-2xl text-xs ${
                    m.from === 'user'
                      ? 'bg-[#521C8E] text-white'
                      : 'bg-[#F5F1FB] text-[#1A1625]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
              placeholder="Type your message..."
              className="flex-1 px-3.5 py-2 rounded-full border border-[#E5DFF3] text-xs focus:outline-none focus:border-[#521C8E]"
            />
            <button
              type="button"
              onClick={handleSendChat}
              className="w-9 h-9 rounded-full bg-[#521C8E] text-white flex items-center justify-center shrink-0"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      </InAppOverlay>
    </div>
  );
};

/* ─────────────────────────── NOTIFICATIONS ─────────────────────────── */
export const NotificationsScreen: React.FC<{
  items: NotificationItem[];
  onClearAll: () => void;
  onDismissOne?: (id: string) => void;
  onBack: () => void;
}> = ({ items, onClearAll, onDismissOne, onBack }) => {
  const [tab, setTab] = useState<'notification' | 'promotion'>('notification');

  const filtered = items.filter((n) => n.type === tab);

  return (
    <div className="min-h-full bg-white pb-6">
      <StatusHeader
        title="Notification"
        onBack={onBack}
        rightSlot={
          <button
            type="button"
            onClick={onClearAll}
            aria-label="Clear notifications"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#1A1625] hover:bg-slate-100"
          >
            <Trash2 size={18} />
          </button>
        }
      />

      <div className="px-4 mt-2">
        <div className="grid grid-cols-2 gap-2 mb-4">
          <button
            type="button"
            onClick={() => setTab('notification')}
            className={`py-2.5 rounded-xl text-xs font-bold transition-colors ${
              tab === 'notification'
                ? 'bg-[#521C8E] text-white'
                : 'bg-[#F9F8FC] text-[#8A8696]'
            }`}
          >
            Notification
          </button>
          <button
            type="button"
            onClick={() => setTab('promotion')}
            className={`py-2.5 rounded-xl text-xs font-bold transition-colors ${
              tab === 'promotion'
                ? 'bg-[#521C8E] text-white'
                : 'bg-[#F9F8FC] text-[#8A8696]'
            }`}
          >
            Promotions
          </button>
        </div>

        {filtered.length === 0 ? (
          <div className="py-20 text-center">
            <div className="w-14 h-14 rounded-full bg-[#F5F1FB] text-[#521C8E] mx-auto flex items-center justify-center mb-3">
              <Bell size={24} />
            </div>
            <p className="text-sm font-bold text-[#1A1625]">No notifications yet</p>
            <p className="text-xs text-[#7A7588] mt-1">
              Updates about your bus arrivals and tickets will appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-[#ECE8F4] bg-[#FAF8FE] p-3.5"
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <p className="text-xs font-extrabold text-[#521C8E]">{item.title}</p>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] text-[#8A8696]">{item.time}</span>
                    {onDismissOne && (
                      <button
                        type="button"
                        onClick={() => onDismissOne(item.id)}
                        aria-label="Dismiss notification"
                        className="text-[10px] text-[#8A8696] hover:text-[#DC2626]"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>
                <p className="text-xs text-[#5C5868] leading-relaxed">{item.message}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
