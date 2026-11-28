import React, { useEffect, useState } from 'react';
import {
  Armchair,
  Banknote,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  CreditCard,
  Download,
  Loader2,
  Lock,
  MapPin,
  Minus,
  Phone,
  Plus,
  QrCode,
  Share2,
  ShieldCheck,
  Tag,
  User,
  Users,
  Wallet,
  XCircle,
} from 'lucide-react';
import {
  ActiveTicket,
  BookingMode,
  InterstateBus,
  LocalBus,
  PassengerDraft,
  PaymentMethodType,
} from '../types/bus';
import { USER_PROFILE } from '../data/mockData';
import { StatusHeader } from '../components/common/StatusHeader';
import {
  PinkCoachSvg,
  PurpleYellowCoachSvg,
  QrCodeMatrix,
} from '../components/common/BusArtwork';
import { InAppOverlay } from '../components/common/InAppOverlay';
import { useAuth } from '../context/AuthContext';

/* ─────────────────────────── PASSENGER DETAILS ─────────────────────────── */
export const PassengerDetailsScreen: React.FC<{
  mode: BookingMode;
  localBus: LocalBus;
  interstateBus: InterstateBus;
  selectedSeats: string[];
  draft: PassengerDraft;
  onChangeDraft: (d: PassengerDraft) => void;
  paymentMethod: PaymentMethodType;
  onChangePayment: (m: PaymentMethodType) => void;
  onBack: () => void;
  onNotifications: () => void;
  onProceed: () => void;
}> = ({
  mode,
  localBus,
  interstateBus,
  selectedSeats,
  draft,
  onChangeDraft,
  paymentMethod,
  onChangePayment,
  onBack,
  onNotifications,
  onProceed,
}) => {
  const { user } = useAuth();
  const isPink = mode === 'local' ? localBus.isPink : interstateBus.isPink;
  const seatCount = mode === 'local' ? draft.passengerCount : Math.max(1, selectedSeats.length);
  const baseFare = mode === 'local' ? localBus.fare : interstateBus.fare;
  const totalFare = baseFare * seatCount;
  const seatsDisplay = selectedSeats.length > 0 ? selectedSeats.join(', ') : 'B1';

  useEffect(() => {
    if (!draft.fullName && !draft.mobile) {
      const cleanPhone = user.phone.replace(/\D/g, '').slice(-10);
      onChangeDraft({
        ...draft,
        fullName: isPink ? 'Priya Kumari' : user.name,
        mobile: cleanPhone,
        gender: isPink ? 'Female' : user.gender,
      });
    }
  }, []);

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6">
      <StatusHeader
        title="Passenger Details"
        subtitle="Generate QR Ticket"
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-3.5">
        {/* Top Bus Summary Card */}
        {mode === 'local' ? (
          <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-base font-extrabold text-[#521C8E]">{localBus.name}</h2>
              {isPink ? (
                <span className="px-2.5 py-0.5 rounded-full bg-[#FDF2F8] text-[#F03881] text-[10px] font-bold">
                  ♀ Women Only
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#16A34A] text-[10px] font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                  Bus Arriving
                </span>
              )}
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px] mb-2">
              <div>
                <p className="text-[#8A8696]">Bus Number</p>
                <p className="font-bold text-[#1A1625] tabular-nums">{localBus.busNumber}</p>
              </div>
              <div>
                <p className="text-[#8A8696]">Route</p>
                <p className="font-bold text-[#1A1625] leading-tight">
                  {isPink ? 'Mithapur Bus Stand → Gandhi Maidan' : 'Patna Junction → Gandhi Maidan'}
                </p>
              </div>
              <div>
                <p className="text-[#8A8696]">ETA</p>
                <p className="font-bold text-[#1A1625]">
                  Arriving in {localBus.etaMins} mins
                </p>
              </div>
            </div>

            <div className="flex items-end justify-between mt-1">
              <div>
                <p className="text-[11px] text-[#8A8696]">Fare</p>
                <p className="text-lg font-extrabold text-[#1A1625] tabular-nums">₹{baseFare}</p>
              </div>
              {isPink ? (
                <PinkCoachSvg className="w-28 h-16 -mr-2 -mb-2" />
              ) : (
                <PurpleYellowCoachSvg className="w-28 h-16 -mr-2 -mb-2" />
              )}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs">
            <div className="flex items-start gap-3 pb-3 border-b border-slate-100">
              <div className="w-22 h-16 rounded-2xl bg-[#F8F7FC] flex items-center justify-center shrink-0">
                {isPink ? (
                  <PinkCoachSvg className="w-20 h-14" />
                ) : (
                  <PurpleYellowCoachSvg className="w-20 h-14" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <h2 className="text-sm font-extrabold text-[#521C8E] truncate">
                    {interstateBus.name}
                  </h2>
                  {isPink && (
                    <span className="px-2 py-0.5 rounded-md bg-[#FDF2F8] text-[#F03881] text-[10px] font-bold">
                      ♀ Women Only
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <p className="font-bold text-[#1A1625] tabular-nums">
                      {isPink ? '09:00 PM' : interstateBus.departureTime}
                    </p>
                    <p className="text-[10px] text-[#7A7588]">{interstateBus.fromStop}</p>
                  </div>
                  <div className="text-center text-[10px] text-[#7A7588]">
                    {interstateBus.duration}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-[#1A1625] tabular-nums">
                      {interstateBus.arrivalTime}
                    </p>
                    <p className="text-[10px] text-[#7A7588]">{interstateBus.toStop}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 pt-2.5 text-[11px]">
              <div>
                <p className="text-[#8A8696] flex items-center gap-1">
                  <Armchair size={11} /> {selectedSeats.length > 1 ? 'Seats' : 'Seat'}
                </p>
                <p className="font-bold text-[#521C8E] mt-0.5 truncate">{seatsDisplay}</p>
              </div>
              <div>
                <p className="text-[#8A8696] flex items-center gap-1"><Clock size={11} /> Departure</p>
                <p className="font-bold text-[#521C8E] mt-0.5 tabular-nums">
                  {isPink ? '09:30 PM' : interstateBus.departureTime}
                </p>
              </div>
              <div>
                <p className="text-[#8A8696] flex items-center gap-1"><Clock size={11} /> Arrival</p>
                <p className="font-bold text-[#521C8E] mt-0.5 tabular-nums">
                  {interstateBus.arrivalTime}
                </p>
              </div>
              <div>
                <p className="text-[#8A8696] flex items-center gap-1"><Calendar size={11} /> Date</p>
                <p className="font-bold text-[#521C8E] mt-0.5">25 Jun 2026</p>
              </div>
            </div>
          </div>
        )}

        {/* Passenger Input Form */}
        <div className="flex items-center gap-2 text-sm font-bold text-[#521C8E]">
          <span className="w-7 h-7 rounded-full bg-[#F3EEFA] flex items-center justify-center">
            <User size={15} />
          </span>
          <span>Add passenger details</span>
        </div>

        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs space-y-3.5">
          <div>
            <label className="block text-xs font-semibold text-[#1A1625] mb-1">Full Name</label>
            <input
              type="text"
              value={draft.fullName}
              onChange={(e) => onChangeDraft({ ...draft, fullName: e.target.value })}
              placeholder="Enter Passenger Name"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] text-sm text-[#1A1625] focus:outline-none focus:border-[#521C8E]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1A1625] mb-1">Mobile Number</label>
            <input
              type="tel"
              value={draft.mobile}
              onChange={(e) => onChangeDraft({ ...draft, mobile: e.target.value })}
              placeholder="Enter Mobile Number"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] text-sm text-[#1A1625] focus:outline-none focus:border-[#521C8E] tabular-nums"
            />
          </div>

          <div className="flex items-center gap-4">
            {!isPink && (
              <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[#1A1625]">
                <input
                  type="radio"
                  name="gender"
                  checked={draft.gender === 'Male'}
                  onChange={() => onChangeDraft({ ...draft, gender: 'Male' })}
                  className="accent-[#521C8E] w-4 h-4"
                />
                <span>Male</span>
              </label>
            )}
            <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-[#1A1625]">
              <input
                type="radio"
                name="gender"
                checked={isPink || draft.gender === 'Female'}
                onChange={() => onChangeDraft({ ...draft, gender: 'Female' })}
                className="accent-[#521C8E] w-4 h-4"
              />
              <span>Female</span>
            </label>
          </div>

          {mode === 'interstate' && selectedSeats.length > 1 && (
            <div className="pt-1 space-y-2 border-t border-slate-100">
              <p className="text-xs font-bold text-[#521C8E]">
                Co-Passengers ({selectedSeats.length - 1})
              </p>
              {selectedSeats.slice(1).map((seatCode, idx) => (
                <div key={seatCode}>
                  <label className="block text-[11px] font-medium text-[#5C5868] mb-1">
                    Seat {seatCode} Passenger Name
                  </label>
                  <input
                    type="text"
                    value={draft.coPassengers[idx] || ''}
                    onChange={(e) => {
                      const next = [...draft.coPassengers];
                      next[idx] = e.target.value;
                      onChangeDraft({ ...draft, coPassengers: next });
                    }}
                    placeholder={`Co-passenger for Seat ${seatCode}`}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#E5DFF3] text-xs text-[#1A1625] focus:outline-none focus:border-[#521C8E]"
                  />
                </div>
              ))}
            </div>
          )}

          {mode === 'local' ? (
            <div className="flex items-center justify-between pt-1">
              <span className="text-xs font-semibold text-[#1A1625]">Number of Passenger</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      ...draft,
                      passengerCount: Math.max(1, draft.passengerCount - 1),
                    })
                  }
                  className="w-8 h-8 rounded-lg bg-[#F4F2F8] flex items-center justify-center text-[#1A1625]"
                >
                  <Minus size={14} />
                </button>
                <span className="text-sm font-bold tabular-nums w-4 text-center">
                  {draft.passengerCount}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onChangeDraft({
                      ...draft,
                      passengerCount: Math.min(6, draft.passengerCount + 1),
                    })
                  }
                  className="w-8 h-8 rounded-lg bg-[#F4F2F8] flex items-center justify-center text-[#1A1625]"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          ) : (
            <div>
              <label className="block text-xs font-semibold text-[#1A1625] mb-1">
                Emergency Contact (Optional)
              </label>
              <input
                type="tel"
                value={draft.emergencyContact}
                onChange={(e) => onChangeDraft({ ...draft, emergencyContact: e.target.value })}
                placeholder="Enter emergency contact number"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] text-sm text-[#1A1625] focus:outline-none focus:border-[#521C8E] tabular-nums"
              />
            </div>
          )}
        </div>

        {/* Fare Summary */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xs font-bold">
              ₹
            </span>
            <h3 className="text-sm font-bold text-[#1A1625]">Fare Summary</h3>
          </div>
          <div className="space-y-2 text-xs">
            {mode === 'interstate' && (
              <div className="flex justify-between text-[#5C5868]">
                <span>{selectedSeats.length > 1 ? 'Selected Seats' : 'Seat'}</span>
                <span className="font-bold text-[#1A1625]">{seatsDisplay}</span>
              </div>
            )}
            <div className="flex justify-between text-[#5C5868]">
              <span>Base Fare (₹{baseFare} × {seatCount})</span>
              <span className="font-bold text-[#1A1625] tabular-nums">₹{totalFare}</span>
            </div>
            <div className="flex justify-between text-[#5C5868]">
              <span>Passengers</span>
              <span className="font-bold text-[#1A1625] tabular-nums">{seatCount}</span>
            </div>
            <div className="flex justify-between text-[#5C5868] pb-2 border-b border-dashed border-slate-200">
              <span>Taxes</span>
              <span className="font-bold text-[#1A1625] tabular-nums">₹0</span>
            </div>
            <div className="flex justify-between items-center pt-1">
              <span className="text-sm font-bold text-[#1A1625]">Total</span>
              <span className="text-base font-extrabold text-[#521C8E] tabular-nums">
                ₹{totalFare}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Payment selector for Local */}
        {mode === 'local' && (
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-[#521C8E] mb-2">
              <CreditCard size={16} />
              <span>Payment Method</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'upi', label: 'UPI' },
                  { id: 'wallet', label: 'Wallet' },
                  { id: 'card', label: 'Card' },
                ] as const
              ).map((pm) => {
                const active = paymentMethod === pm.id;
                return (
                  <button
                    key={pm.id}
                    type="button"
                    onClick={() => onChangePayment(pm.id)}
                    className={`py-2.5 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-between ${
                      active
                        ? 'border-[#521C8E] bg-[#F5F1FB] text-[#521C8E]'
                        : 'border-[#ECE8F4] bg-white text-[#5C5868]'
                    }`}
                  >
                    <span>{pm.label}</span>
                    <span
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        active ? 'bg-[#521C8E] border-[#521C8E] text-white' : 'border-slate-300'
                      }`}
                    >
                      {active && <Check size={10} />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={onProceed}
          className="w-full py-3.5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-bold text-sm shadow-lg transition-colors"
        >
          {mode === 'local' ? `Proceed To Pay ₹${totalFare}` : 'Proceed To Pay'}
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────── PAYMENT SCREEN ─────────────────────────── */
export const PaymentScreen: React.FC<{
  mode: BookingMode;
  localBus: LocalBus;
  interstateBus: InterstateBus;
  selectedSeats: string[];
  passengerName: string;
  passengerCount: number;
  paymentMethod: PaymentMethodType;
  onChangePayment: (m: PaymentMethodType) => void;
  couponApplied: boolean;
  onApplyCoupon: (code: string) => void;
  onBack: () => void;
  onNotifications: () => void;
  onPayNow: (finalAmount: number) => void;
}> = ({
  mode,
  localBus,
  interstateBus,
  selectedSeats,
  passengerName,
  passengerCount,
  paymentMethod,
  onChangePayment,
  couponApplied,
  onApplyCoupon,
  onBack,
  onNotifications,
  onPayNow,
}) => {
  const { user, deductWallet, topUpWallet } = useAuth();
  const [couponInput, setCouponInput] = useState('');
  const [showGatewaySheet, setShowGatewaySheet] = useState(false);
  const [expandedGroup, setExpandedGroup] = useState<'wallet' | 'upi' | 'card' | null>(null);
  const [selectedSubOption, setSelectedSubOption] = useState<string>('Google Pay');
  const [authorizing, setAuthorizing] = useState(false);
  const [walletError, setWalletError] = useState<string | null>(null);

  const isPink = mode === 'local' ? localBus.isPink : interstateBus.isPink;
  const seatCount = mode === 'local' ? passengerCount : Math.max(1, selectedSeats.length);
  const baseFare =
    mode === 'local' ? localBus.fare * passengerCount : interstateBus.fare * seatCount;
  const discount = mode === 'interstate' && couponApplied ? 50 : 0;
  const totalPayable = Math.max(0, baseFare - discount);
  const seatsDisplay = selectedSeats.length > 0 ? selectedSeats.join(', ') : 'B1';

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6 relative">
      <StatusHeader
        title="Payment"
        subtitle="Complete your booking"
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-3.5">
        {/* Booking Summary Card */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs">
          <div className="flex items-start gap-3 pb-3 border-b border-slate-100">
            <div className="w-20 h-16 rounded-2xl bg-[#F8F7FC] flex items-center justify-center shrink-0">
              {isPink ? (
                <PinkCoachSvg className="w-18 h-13" />
              ) : (
                <PurpleYellowCoachSvg className="w-18 h-13" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <h2 className="text-sm font-extrabold text-[#521C8E] truncate">
                  {mode === 'local' ? localBus.name : interstateBus.name}
                </h2>
                {isPink && (
                  <span className="px-2 py-0.5 rounded-md bg-[#FDF2F8] text-[#F03881] text-[10px] font-bold">
                    ♀ Women Only
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-[#1A1625] tabular-nums">
                    {mode === 'local'
                      ? localBus.currentStopTime
                      : isPink
                      ? '09:00 PM'
                      : interstateBus.departureTime}
                  </p>
                  <p className="text-[10px] text-[#7A7588]">
                    {mode === 'local' ? localBus.currentStop : interstateBus.fromStop}
                  </p>
                </div>
                <span className="text-[10px] text-[#7A7588]">
                  {mode === 'local' ? `${localBus.durationMins} mins` : interstateBus.duration}
                </span>
                <div className="text-right">
                  <p className="font-bold text-[#1A1625] tabular-nums">
                    {mode === 'local' ? localBus.nextStopTime : interstateBus.arrivalTime}
                  </p>
                  <p className="text-[10px] text-[#7A7588]">
                    {mode === 'local' ? localBus.nextStop : interstateBus.toStop}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2 pt-2.5 text-[11px]">
            <div>
              <p className="text-[#8A8696]">
                {mode === 'local'
                  ? 'Bus'
                  : selectedSeats.length > 1
                  ? `Seats (${selectedSeats.length})`
                  : 'Selected Seat'}
              </p>
              <p className="font-bold text-[#521C8E] mt-0.5 truncate">
                {mode === 'local' ? localBus.busNumber : seatsDisplay}
              </p>
            </div>
            <div>
              <p className="text-[#8A8696]">Passenger</p>
              <p className="font-bold text-[#521C8E] mt-0.5 truncate">
                {passengerName || (isPink ? 'Priya Kumari' : user.name || USER_PROFILE.name)}
              </p>
            </div>
            <div>
              <p className="text-[#8A8696]">Departure</p>
              <p className="font-bold text-[#521C8E] mt-0.5 tabular-nums">
                {mode === 'local' ? localBus.currentStopTime : interstateBus.departureTime}
              </p>
            </div>
            <div>
              <p className="text-[#8A8696]">Arrival</p>
              <p className="font-bold text-[#521C8E] mt-0.5 tabular-nums">
                {mode === 'local' ? localBus.nextStopTime : interstateBus.arrivalTime}
              </p>
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-7 h-7 rounded-full bg-[#F3EEFA] text-[#521C8E] flex items-center justify-center">
              <CreditCard size={15} />
            </span>
            <h3 className="text-sm font-bold text-[#521C8E]">Choose Payment Method</h3>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'upi', label: 'UPI' },
                { id: 'wallet', label: 'Wallet' },
                { id: 'card', label: 'Card' },
              ] as const
            ).map((pm) => {
              const active = paymentMethod === pm.id;
              return (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => onChangePayment(pm.id)}
                  className={`py-2.5 px-2.5 rounded-xl border text-xs font-bold flex items-center justify-between ${
                    active
                      ? 'border-[#521C8E] bg-[#F5F1FB] text-[#521C8E]'
                      : 'border-[#ECE8F4] bg-white text-[#5C5868]'
                  }`}
                >
                  <span>{pm.label}</span>
                  <span
                    className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                      active ? 'bg-[#521C8E] border-[#521C8E] text-white' : 'border-slate-300'
                    }`}
                  >
                    {active && <Check size={10} />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Apply Coupon */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-7 h-7 rounded-full bg-[#F3EEFA] text-[#521C8E] flex items-center justify-center">
              <Tag size={14} />
            </span>
            <h3 className="text-sm font-bold text-[#521C8E]">Apply Coupon</h3>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <input
              type="text"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              placeholder="Enter coupon code (SAVE50)"
              className="flex-1 px-3 py-2 rounded-xl border border-[#E5DFF3] text-xs focus:outline-none focus:border-[#521C8E]"
            />
            <button
              type="button"
              onClick={() => onApplyCoupon(couponInput || 'SAVE50')}
              className="px-4 py-2 rounded-xl bg-[#521C8E] text-white text-xs font-bold hover:bg-[#3E136D]"
            >
              Apply
            </button>
          </div>

          <button
            type="button"
            onClick={() => onApplyCoupon('SAVE50')}
            className="w-full rounded-xl border border-[#E5DFF3] bg-[#FAF8FE] px-3 py-2.5 flex items-center justify-between text-left"
          >
            <div>
              <p className="text-xs font-extrabold text-[#1A1625]">SAVE50</p>
              <p className="text-[10px] text-[#7A7588]">Get ₹50 instant discount</p>
            </div>
            <span className="text-xs font-bold text-[#16A34A] flex items-center gap-1">
              <CheckCircle2 size={14} />
              <span>{couponApplied ? 'Applied' : 'Tap to Apply'}</span>
            </span>
          </button>
        </div>

        {/* Fare Breakdown */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-6 h-6 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center text-xs font-bold">
              ₹
            </span>
            <h3 className="text-sm font-bold text-[#1A1625]">Fare Breakdown</h3>
          </div>
          <div className="space-y-2 text-xs">
            <div className="flex justify-between text-[#5C5868]">
              <span>Base Fare</span>
              <span className="font-bold text-[#1A1625] tabular-nums">₹{baseFare}</span>
            </div>
            <div className="flex justify-between text-[#5C5868]">
              <span>Taxes &amp; Charges</span>
              <span className="font-bold text-[#1A1625] tabular-nums">₹0</span>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#16A34A] font-semibold">
                <span>Discount ( SAVE50)</span>
                <span className="tabular-nums">-₹{discount}</span>
              </div>
            )}
            <div className="flex justify-between items-center pt-2 border-t border-dashed border-slate-200">
              <span className="text-sm font-bold text-[#521C8E]">Total Payable</span>
              <span className="text-base font-extrabold text-[#521C8E] tabular-nums">
                ₹{totalPayable}
              </span>
            </div>
          </div>
        </div>

        {/* Verified Gateway Strip */}
        <div className="bg-white rounded-2xl p-3 border border-[#ECE8F4] flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#521C8E] text-white flex items-center justify-center shrink-0">
            <Lock size={16} />
          </div>
          <div>
            <p className="text-xs font-bold text-[#1A1625]">Secure Payment</p>
            <p className="text-[10px] text-[#7A7588]">BSRTC Verified Payment Gateway</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowGatewaySheet(true)}
          className="w-full py-3.5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
        >
          <ShieldCheck size={18} />
          <span className="tabular-nums">Pay Securely ₹{totalPayable}</span>
        </button>
      </div>

      {/* Payment Gateway Bottom Sheet (matching Payment-2/3/4/5 screenshots) */}
      <InAppOverlay
        open={showGatewaySheet}
        onClose={() => setShowGatewaySheet(false)}
        variant="sheet"
      >
        <div className="bg-white rounded-t-3xl w-full p-5 pb-7 shadow-2xl">
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-3" />
            <h3 className="text-base font-bold text-[#1A1625] mb-3 tabular-nums">
              Paying ₹{totalPayable}
            </h3>

            <div className="divide-y divide-slate-100 mb-4 max-h-72 overflow-y-auto no-scrollbar">
              <button
                type="button"
                onClick={() => {
                  onChangePayment('cash');
                  setWalletError(null);
                }}
                className={`w-full py-3 px-2 rounded-xl flex items-center justify-between text-left ${
                  paymentMethod === 'cash' ? 'bg-[#F3EEFA]' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <Banknote size={17} />
                  </div>
                  <span className="text-sm font-semibold text-[#1A1625]">Cash</span>
                </div>
                <span className="px-2.5 py-0.5 rounded bg-[#FACC15] text-[10px] font-bold text-[#1A1625]">
                  {paymentMethod === 'cash' ? 'Selected' : 'Default'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onChangePayment('phonepe');
                  setWalletError(null);
                }}
                className={`w-full py-3 px-2.5 rounded-xl flex items-center justify-between text-left my-1 ${
                  paymentMethod === 'phonepe' ? 'bg-[#F3EEFA]' : 'bg-[#FAF8FE]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#5F259F] text-white flex items-center justify-center font-bold text-xs">
                    पे
                  </div>
                  <span className="text-sm font-semibold text-[#1A1625]">PhonePe</span>
                </div>
                <span className="text-xs font-bold text-[#521C8E]">
                  {paymentMethod === 'phonepe' ? 'SELECTED' : 'SELECT'}
                </span>
              </button>

              {/* Wallet / Gift Card Expandable */}
              <div>
                <button
                  type="button"
                  onClick={() => {
                    onChangePayment('wallet');
                    setExpandedGroup(expandedGroup === 'wallet' ? null : 'wallet');
                    setWalletError(null);
                  }}
                  className="w-full py-3 px-1 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-600 flex items-center justify-center">
                      <Wallet size={17} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1A1625]">
                        Wallet/Gift Card (₹{user.walletBalance.toFixed(2)})
                      </p>
                      <p className="text-[10px] text-[#8A8696]">Paytm, Amazon, Mobikwik, Freecharge</p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8A8696] transition-transform ${
                      expandedGroup === 'wallet' ? 'rotate-180 text-[#521C8E]' : ''
                    }`}
                  />
                </button>
                {expandedGroup === 'wallet' && (
                  <div className="pb-2.5 pl-11 pr-2 space-y-1.5">
                    {['BSRTC Wallet', 'Paytm Wallet', 'Amazon Pay'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          onChangePayment('wallet');
                          setSelectedSubOption(opt);
                          setWalletError(null);
                        }}
                        className={`w-full px-3 py-2 rounded-xl border text-xs font-semibold flex items-center justify-between ${
                          paymentMethod === 'wallet' && selectedSubOption === opt
                            ? 'bg-[#F5F1FB] border-[#521C8E] text-[#521C8E]'
                            : 'bg-white border-[#ECE8F4] text-[#1A1625]'
                        }`}
                      >
                        <span>{opt}</span>
                        <span className="text-[11px] font-bold">
                          {opt === 'BSRTC Wallet' ? `₹${user.walletBalance.toFixed(2)}` : 'Linked'}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* UPI Expandable */}
              <div>
                <button
                  type="button"
                  onClick={() => {
                    onChangePayment('upi');
                    setExpandedGroup(expandedGroup === 'upi' ? null : 'upi');
                    setWalletError(null);
                  }}
                  className="w-full py-3 px-1 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 text-[#521C8E] flex items-center justify-center font-extrabold text-[10px]">
                      UPI
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1A1625]">UPI</p>
                      <p className="text-[10px] text-[#8A8696]">Google Pay, Popular UPI Apps</p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8A8696] transition-transform ${
                      expandedGroup === 'upi' ? 'rotate-180 text-[#521C8E]' : ''
                    }`}
                  />
                </button>
                {expandedGroup === 'upi' && (
                  <div className="pb-2.5 pl-11 pr-2 flex flex-wrap gap-1.5">
                    {['Google Pay', 'BHIM UPI', 'Paytm UPI'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          onChangePayment('upi');
                          setSelectedSubOption(opt);
                        }}
                        className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold ${
                          paymentMethod === 'upi' && selectedSubOption === opt
                            ? 'bg-[#521C8E] text-white border-[#521C8E]'
                            : 'bg-[#FAF8FE] text-[#1A1625] border-[#E5DFF3]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Card / NetBanking Expandable */}
              <div>
                <button
                  type="button"
                  onClick={() => {
                    onChangePayment('card');
                    setExpandedGroup(expandedGroup === 'card' ? null : 'card');
                    setWalletError(null);
                  }}
                  className="w-full py-3 px-1 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-sky-100 text-sky-600 flex items-center justify-center">
                      <Building2 size={17} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#1A1625]">Pay by Card, NB</p>
                      <p className="text-[10px] text-[#8A8696]">NetBanking, CC, QR Scan, other wallet</p>
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-[#8A8696] transition-transform ${
                      expandedGroup === 'card' ? 'rotate-180 text-[#521C8E]' : ''
                    }`}
                  />
                </button>
                {expandedGroup === 'card' && (
                  <div className="pb-2.5 pl-11 pr-2 flex flex-wrap gap-1.5">
                    {['RuPay •••• 4582', 'NetBanking', 'Dynamic QR'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          onChangePayment('card');
                          setSelectedSubOption(opt);
                        }}
                        className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold ${
                          paymentMethod === 'card' && selectedSubOption === opt
                            ? 'bg-[#521C8E] text-white border-[#521C8E]'
                            : 'bg-[#FAF8FE] text-[#1A1625] border-[#E5DFF3]'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {walletError && (
              <div className="mb-3 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 flex items-center justify-between gap-2 text-[11px] text-amber-800 font-semibold">
                <span>{walletError}</span>
                <button
                  type="button"
                  onClick={() => {
                    topUpWallet(500);
                    setWalletError(null);
                  }}
                  className="px-2.5 py-1 rounded-full bg-[#521C8E] text-white text-[10px] font-bold shrink-0"
                >
                  + Add ₹500
                </button>
              </div>
            )}

            <button
              type="button"
              disabled={authorizing}
              onClick={() => {
                if (paymentMethod === 'wallet' && selectedSubOption === 'BSRTC Wallet') {
                  const ok = deductWallet(totalPayable);
                  if (!ok) {
                    setWalletError(
                      `Insufficient BSRTC Wallet (₹${user.walletBalance.toFixed(2)}). Top up or pick UPI.`,
                    );
                    return;
                  }
                }
                setAuthorizing(true);
                setTimeout(() => {
                  setAuthorizing(false);
                  setShowGatewaySheet(false);
                  onPayNow(totalPayable);
                }, 650);
              }}
              className="w-full py-3.5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] disabled:opacity-80 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
            >
              {authorizing ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <ShieldCheck size={18} />
              )}
              <span className="tabular-nums">
                {authorizing ? 'Authorizing Payment...' : `Pay Securely ₹${totalPayable}`}
              </span>
            </button>
        </div>
      </InAppOverlay>
    </div>
  );
};

/* ─────────────────────────── PROCESSING GATEWAY (NOTCH CARD) ─────────────────────────── */
export const ProcessingTicketGatewayScreen: React.FC<{
  onBack: () => void;
  onNotifications: () => void;
  onContinueToQr: () => void;
}> = ({ onBack, onNotifications, onContinueToQr }) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(2), 550);
    const t2 = setTimeout(() => setStep(3), 1100);
    const t3 = setTimeout(() => setStep(4), 1650);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const steps = [
    'Waiting for payment',
    'Sending request to BSRTC',
    'Waiting for confirmation',
    step >= 4 ? 'Ticket generation in progress' : 'Waiting for confirmation',
  ];

  return (
    <div className="min-h-full bg-[#F9F8FC] flex flex-col justify-between pb-6">
      <div>
        <StatusHeader onBack={onBack} onNotifications={onNotifications} />

        <div className="mx-4 mt-3 bg-white rounded-3xl p-5 border border-[#ECE8F4] shadow-sm relative">
          <h2 className="text-base font-bold text-[#1A1625] mb-5">Processing Ticket Purchase</h2>

          <div className="space-y-6 relative pl-1 pb-4">
            {steps.map((label, idx) => {
              const num = idx + 1;
              const done = step > num || (step === 4 && num === 4);
              const active = step === num && step < 4;
              return (
                <div key={`${idx}-${label}`} className="flex items-center gap-3.5 relative">
                  {idx < 3 && (
                    <div
                      className={`absolute left-3.5 top-7 w-0.5 h-6 ${
                        step > num ? 'bg-[#166534]' : 'bg-slate-200'
                      }`}
                    />
                  )}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      done
                        ? 'bg-[#166534] text-white'
                        : active
                        ? 'border-2 border-[#166534] border-t-transparent animate-spin'
                        : 'border-2 border-[#CBD5E1] bg-white'
                    }`}
                  >
                    {done && <Check size={14} strokeWidth={3} />}
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      done ? 'text-[#1A1625]' : active ? 'text-[#1A1625]' : 'text-[#8A8696]'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="w-9 h-4 bg-[#F9F8FC] rounded-t-full mx-auto -mb-5 border-t border-x border-[#ECE8F4]" />
        </div>
      </div>

      <div className="px-4 mt-8">
        <p className="text-[11px] text-[#7A7588] mb-2">Active ticket before 7:23 PM today</p>
        <button
          type="button"
          disabled={step < 4}
          onClick={onContinueToQr}
          className="w-full py-3.5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] disabled:opacity-55 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
        >
          <QrCode size={18} />
          <span>{step < 4 ? 'Connecting to BSRTC...' : 'Generate QR Ticket'}</span>
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────── PROCESSING PURCHASE ─────────────────────────── */
export const ProcessingPurchaseScreen: React.FC<{
  onBack: () => void;
  onNotifications: () => void;
  onComplete: () => void;
}> = ({ onBack, onNotifications, onComplete }) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(2), 700);
    const t2 = setTimeout(() => setStep(3), 1400);
    const t3 = setTimeout(() => setStep(4), 2100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const steps = [
    'Payment Received',
    'Booking Confirmed',
    'Generating QR Ticket',
    'Ticket generation completed',
  ];

  return (
    <div className="min-h-full bg-white flex flex-col justify-between pb-6">
      <div>
        <StatusHeader
          title="Processing Ticket Purchase"
          subtitle="Please wait while we generate your ticket"
          onBack={onBack}
          onNotifications={onNotifications}
        />

        {/* Animated Purple Ticket Graphic */}
        <div className="my-5 flex justify-center">
          <div className="relative w-44 h-44 rounded-full border-4 border-[#EFE8FA] flex items-center justify-center">
            <div className="absolute inset-0 rounded-full border-t-4 border-[#521C8E] animate-spin-slow" />
            <div className="w-28 h-18 rounded-2xl bg-gradient-to-br from-[#6D28D9] to-[#521C8E] text-white -rotate-12 shadow-xl flex flex-col items-center justify-center">
              <span className="text-lg">🚌</span>
              <span className="text-[11px] font-extrabold tracking-widest mt-0.5">BSRTC</span>
            </div>
          </div>
        </div>

        {/* Stepper Card */}
        <div className="mx-4 bg-white rounded-3xl p-5 border border-[#ECE8F4] shadow-sm space-y-4">
          {steps.map((label, i) => {
            const num = i + 1;
            const done = step >= num;
            const active = step === num && step < 4;
            return (
              <div key={label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                      done
                        ? 'bg-[#166534] text-white'
                        : 'border-2 border-[#CBD5E1] text-[#8A8696]'
                    }`}
                  >
                    {done ? <Check size={14} /> : num}
                  </div>
                  <span
                    className={`text-sm font-medium ${
                      done ? 'text-[#1A1625]' : 'text-[#8A8696]'
                    }`}
                  >
                    {label}
                  </span>
                </div>
                {done && !active && <Check size={16} className="text-[#16A34A]" />}
                {active && (
                  <span className="w-4 h-4 rounded-full border-2 border-[#521C8E] border-t-transparent animate-spin" />
                )}
              </div>
            );
          })}
        </div>

        <div className="mx-4 mt-4 bg-[#F5F1FB] rounded-2xl p-3.5 flex items-center gap-3">
          <div className="w-5 h-5 rounded-full border-2 border-[#521C8E] border-t-transparent animate-spin shrink-0" />
          <div>
            <p className="text-xs font-bold text-[#1A1625]">
              {step >= 4 ? 'Your QR ticket is ready!' : 'Your ticket is being generated'}
            </p>
            <p className="text-[11px] text-[#7A7588]">Please do not close the application</p>
          </div>
        </div>
      </div>

      <div className="px-4 mt-6">
        <p className="text-[11px] text-[#7A7588] mb-2">Active ticket before 7:23 PM today</p>
        <button
          type="button"
          onClick={onComplete}
          className="w-full py-3.5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-colors"
        >
          <QrCode size={18} />
          <span>Generate QR Ticket</span>
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────── TICKET GENERATED (INTERSTATE) ─────────────────────────── */
export const TicketGeneratedScreen: React.FC<{
  ticket: ActiveTicket;
  onBack: () => void;
  onDownload: () => void;
  onShare: () => void;
  onCancel: () => void;
  onOpenMenu: () => void;
}> = ({ ticket, onBack, onDownload, onShare, onCancel, onOpenMenu }) => {
  return (
    <div className="min-h-full bg-[#F9F8FC] pb-8">
      <StatusHeader
        title="Ticket Generated!"
        subtitle="Your journey is confirmed"
        onBack={onBack}
        showMenuDots
        onMenuDots={onOpenMenu}
      />

      <div className="px-4 mt-2 space-y-4">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-[#16A34A] text-white flex items-center justify-center shadow-lg mb-3">
            <Check size={34} strokeWidth={3} />
          </div>
          <span className="px-5 py-1.5 rounded-xl bg-[#ECFDF5] text-[#16A34A] text-sm font-bold border border-[#BBF7D0]">
            Booking Confirmed
          </span>
        </div>

        {/* Purple Header Ticket Card */}
        <div className="bg-white rounded-3xl overflow-hidden border border-[#ECE8F4] shadow-md">
          <div className="bg-[#521C8E] text-white px-4 py-3.5">
            <h2 className="text-base font-extrabold">{ticket.busName}</h2>
            <p className="text-xs text-white/90 mt-0.5">
              {ticket.from} → {ticket.to}
            </p>
          </div>
          <div className="p-4 grid grid-cols-2 gap-y-3.5 gap-x-4 text-xs">
            <div>
              <p className="text-[#8A8696] flex items-center gap-1"><Calendar size={12} /> Date</p>
              <p className="font-bold text-[#1A1625] mt-0.5">{ticket.date}</p>
            </div>
            <div>
              <p className="text-[#8A8696] flex items-center gap-1"><Clock size={12} /> Departure</p>
              <p className="font-bold text-[#1A1625] mt-0.5 tabular-nums">{ticket.departureTime || ticket.journeyTime}</p>
            </div>
            <div>
              <p className="text-[#8A8696] flex items-center gap-1"><User size={12} /> Passenger</p>
              <p className="font-bold text-[#1A1625] mt-0.5">{ticket.passengerName}</p>
            </div>
            <div>
              <p className="text-[#8A8696] flex items-center gap-1">
                <Armchair size={12} /> {ticket.seats && ticket.seats.length > 1 ? 'Seats' : 'Seat'}
              </p>
              <p className="font-bold text-[#1A1625] mt-0.5">
                {ticket.seats?.join(', ') || ticket.seat || 'B1'}
              </p>
            </div>
            <div>
              <p className="text-[#8A8696]">Fare</p>
              <p className="font-bold text-[#1A1625] mt-0.5 tabular-nums">₹{ticket.fare}</p>
            </div>
            <div>
              <p className="text-[#8A8696]">Booking ID</p>
              <p className="font-bold text-[#1A1625] mt-0.5 font-mono">
                {ticket.bookingId || 'BSRTC-458721'}
              </p>
            </div>
          </div>
        </div>

        {/* QR Scan Box */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs flex items-center gap-4">
          <div className="p-2 rounded-2xl border border-[#ECE8F4] shrink-0">
            <QrCodeMatrix seed={ticket.bookingId || ticket.ticketId} size={96} />
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-[#1A1625]">Scan at Boarding Point</h3>
            <p className="text-[11px] text-[#7A7588] mt-1 leading-snug">
              Show this QR code to the conductor while boarding
            </p>
            <div className="flex items-center gap-2 mt-2.5">
              <ShieldCheck size={18} className="text-[#16A34A]" />
              <div>
                <p className="text-xs font-bold text-[#1A1625] leading-none">Ticket Status</p>
                <p className="text-[11px] font-semibold text-[#16A34A]">Verified</p>
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onDownload}
          className="w-full py-3 rounded-full border border-[#521C8E] text-[#521C8E] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#F5F1FB]"
        >
          <Download size={17} />
          <span>Download Ticket</span>
        </button>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onShare}
            className="py-3 rounded-full bg-[#521C8E] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow"
          >
            <Share2 size={15} />
            <span>Share Ticket</span>
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="py-3 rounded-full bg-[#521C8E] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow"
          >
            <XCircle size={15} />
            <span>Cancel Ticket</span>
          </button>
        </div>

        {/* Journey Info */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs">
          <h3 className="text-sm font-bold text-[#521C8E] mb-3">Journey Information</h3>
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-start gap-2">
              <MapPin size={14} className="text-[#8A8696] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] text-[#8A8696]">Boarding Point</p>
                <p className="font-bold text-[#1A1625]">{ticket.from}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Clock size={14} className="text-[#8A8696] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] text-[#8A8696]">Reporting Time</p>
                <p className="font-bold text-[#1A1625] tabular-nums">
                  {ticket.reportingTime || '08:00 PM'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <CreditCard size={14} className="text-[#8A8696] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] text-[#8A8696]">Bus Number</p>
                <p className="font-bold text-[#1A1625] tabular-nums">{ticket.busNumber}</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <Phone size={14} className="text-[#8A8696] mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] text-[#8A8696]">Driver Contact</p>
                <p className="font-bold text-[#1A1625] tabular-nums">
                  {ticket.driverContact || '+91 9123500256'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────── LOCAL QR TICKET VIEW ─────────────────────────── */
export const QrTicketViewScreen: React.FC<{
  ticket: ActiveTicket;
  onBack: () => void;
  onNotifications: () => void;
  onDownload: () => void;
  onCancel: () => void;
}> = ({ ticket, onBack, onNotifications, onDownload, onCancel }) => {
  const [refreshSec, setRefreshSec] = useState(25);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setRefreshSec((s) => (s > 1 ? s - 1 : 25));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const ticketCode = ticket.bookingId || 'BSRTC25052409141';

  const handleCopy = () => {
    navigator.clipboard?.writeText(ticketCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-6">
      <StatusHeader
        title="Your QR Ticket"
        subtitle="Show QR code to conductor"
        onBack={onBack}
        onNotifications={onNotifications}
      />

      <div className="px-4 mt-2 space-y-3.5">
        {/* Bus Top Card */}
        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-base font-extrabold text-[#521C8E]">{ticket.busName}</h2>
            {ticket.isPink ? (
              <span className="px-2.5 py-0.5 rounded-full bg-[#FDF2F8] text-[#F03881] text-[10px] font-bold">
                ♀ Women Only
              </span>
            ) : (
              <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#16A34A] text-[10px] font-bold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                Bus Arriving
              </span>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2 text-[11px] mb-2">
            <div>
              <p className="text-[#8A8696]">Bus Number</p>
              <p className="font-bold text-[#1A1625] tabular-nums">{ticket.busNumber}</p>
            </div>
            <div>
              <p className="text-[#8A8696]">Route</p>
              <p className="font-bold text-[#1A1625] leading-tight">
                {ticket.from} → {ticket.to}
              </p>
            </div>
            <div>
              <p className="text-[#8A8696]">ETA</p>
              <p className="font-bold text-[#1A1625]">
                {ticket.etaText || 'Arriving in 6 mins'}
              </p>
            </div>
          </div>

          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] text-[#8A8696]">Fare</p>
              <p className="text-lg font-extrabold text-[#1A1625] tabular-nums">₹{ticket.fare}</p>
            </div>
            {ticket.isPink ? (
              <PinkCoachSvg className="w-28 h-16 -mr-2 -mb-2" />
            ) : (
              <PurpleYellowCoachSvg className="w-28 h-16 -mr-2 -mb-2" />
            )}
          </div>
        </div>

        {/* Main QR Ticket Card */}
        <div className="bg-white rounded-3xl border border-[#ECE8F4] shadow-md overflow-hidden border-l-4 border-l-[#521C8E]">
          <div className="px-4 py-3 flex items-center justify-between text-xs border-b border-slate-100">
            <span className="text-[#7A7588]">
              Ticket ID :{' '}
              <strong className="text-[#1A1625] font-mono">{ticketCode}</strong>
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="p-1.5 rounded-lg hover:bg-[#F5F1FB] text-[#521C8E] flex items-center gap-1"
            >
              <Copy size={14} />
              {copied && <span className="text-[10px] font-bold">Copied</span>}
            </button>
          </div>

          <div className="bg-[#521C8E] text-white px-4 py-2 flex items-center justify-between text-[11px]">
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              <span>Valid for 15:00 min</span>
            </span>
            <span className="tabular-nums">{ticket.date} | 06:41 AM</span>
          </div>

          <div className="py-5 flex flex-col items-center border-b border-dashed border-slate-200">
            <QrCodeMatrix seed={ticketCode} size={148} />
            <p className="text-[11px] text-[#7A7588] mt-3 tabular-nums">
              Auto refresh in {refreshSec} Sec
            </p>
          </div>

          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-full bg-[#F3EEFA] text-[#521C8E] flex items-center justify-center">
                  <Users size={15} />
                </span>
                <div>
                  <p className="text-[10px] text-[#8A8696]">Passenger</p>
                  <p className="font-bold text-[#1A1625]">{ticket.passengerName}</p>
                </div>
              </div>
              <div>
                <p className="text-[10px] text-[#8A8696]">Passenger</p>
                <p className="font-bold text-[#1A1625] tabular-nums">{ticket.passengerCount}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-[#8A8696]">Total Fare</p>
                <p className="font-bold text-[#521C8E] tabular-nums">₹{ticket.fare}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] pt-1">
              <div>
                <p className="text-[#521C8E] font-semibold">Current</p>
                <p className="font-bold text-[#1A1625]">
                  {ticket.currentStop || 'Mithapur Bus Stand'}
                </p>
                <p className="text-[#7A7588] tabular-nums">{ticket.journeyTime}</p>
              </div>
              <div className="flex-1 mx-2 flex items-center">
                <span className="w-2 h-2 rounded-full bg-[#521C8E]" />
                <div className="flex-1 border-b border-dashed border-slate-300 mx-1" />
                <span className="text-xs">🚌</span>
              </div>
              <div className="text-right">
                <p className="text-[#521C8E] font-semibold">Dropping</p>
                <p className="font-bold text-[#1A1625]">
                  {ticket.droppingStop || 'Gandhi Maidan'}
                </p>
                <p className="text-[#7A7588] tabular-nums">
                  {ticket.arrivalTime || '2:21 PM'}
                </p>
              </div>
            </div>

            <div className="bg-[#F5F1FB] rounded-2xl p-3 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold text-[#521C8E] mb-1">Important instructions</p>
                <p className="text-[10px] text-[#5C5868]">• Show this QR code to the conductor</p>
                <p className="text-[10px] text-[#5C5868]">• Ticket valid only for this journey</p>
              </div>
              <ShieldCheck size={28} className="text-[#521C8E]/50 shrink-0" />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onDownload}
          className="w-full py-3 rounded-full border border-[#521C8E] text-[#521C8E] font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#F5F1FB]"
        >
          <Download size={17} />
          <span>Download Ticket</span>
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="w-full py-3 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow"
        >
          <XCircle size={17} />
          <span>Cancel Ticket</span>
        </button>
      </div>
    </div>
  );
};
