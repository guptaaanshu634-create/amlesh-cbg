import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronsRight,
  Delete,
  HelpCircle,
  Loader2,
  MessageSquareText,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { USER_PROFILE } from '../data/mockData';
import { BSRTCLogoIcon, PurpleYellowCoachSvg, SplashBackdropSvg } from '../components/common/BusArtwork';
import { useAuth } from '../context/AuthContext';

const VALID_INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;
const DEMO_OTP_DIGITS = ['9', '1', '7', '0', '9', '9'];

function normalizeIndianMobileInput(raw: string): string {
  let digits = raw.replace(/\D/g, '');
  if (digits.length > 10 && digits.startsWith('91')) {
    digits = digits.slice(2);
  }
  if (digits.length > 10 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }
  return digits.slice(0, 10);
}

export const SplashScreen: React.FC<{ onContinue: () => void }> = ({ onContinue }) => {
  const { isAuthenticated, user } = useAuth();
  return (
    <div className="min-h-full bg-gradient-to-b from-white via-[#FAF8FE] to-white flex flex-col justify-between pt-12 pb-8 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center text-center px-6 z-10"
      >
        <div className="w-28 h-28 rounded-full bg-white shadow-[0_12px_36px_rgba(82,28,142,0.16)] flex items-center justify-center mb-5 border border-[#EFE9FA]">
          <BSRTCLogoIcon size={96} />
        </div>
        <h1 className="text-[30px] font-extrabold text-[#521C8E] tracking-tight leading-tight">
          Where Is My Bus
        </h1>
        <p className="text-sm font-medium text-[#1A1625] mt-1">Track Before You Travel</p>
      </motion.div>

      <div className="relative mt-4 mb-4">
        <SplashBackdropSvg />
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, delay: 0.12 }}
          className="absolute inset-x-0 bottom-3 flex justify-center"
        >
          <PurpleYellowCoachSvg className="w-72 h-40 drop-shadow-xl" />
        </motion.div>
        <div className="absolute inset-x-0 -bottom-1 h-6 bg-white rounded-t-[50%] border-t-4 border-[#521C8E]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="px-7 z-10"
      >
        <button
          type="button"
          onClick={onContinue}
          className="w-full py-2.5 pl-2.5 pr-5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-semibold text-base flex items-center justify-between shadow-[0_10px_24px_rgba(82,28,142,0.28)] transition-all active:scale-[0.98]"
        >
          <span className="w-10 h-10 rounded-full bg-white text-[#521C8E] flex items-center justify-center">
            <ArrowRight size={20} />
          </span>
          <span>{isAuthenticated ? `Continue (${user.name.split(' ')[0]})` : 'Continue'}</span>
          <ChevronsRight size={20} className="opacity-85" />
        </button>
      </motion.div>
    </div>
  );
};

export const LoginScreen: React.FC<{
  mobile?: string;
  onChangeMobile?: (val: string) => void;
  onBack: () => void;
  onSendOtp: () => void;
}> = ({ mobile: propMobile, onChangeMobile, onBack, onSendOtp }) => {
  const {
    loginMobile,
    setLoginMobile,
    whatsappOptIn,
    setWhatsappOptIn,
    requestOtp,
  } = useAuth();
  const [sending, setSending] = useState(false);
  const [touched, setTouched] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const activeMobile = propMobile ?? loginMobile;
  const normalized = normalizeIndianMobileInput(activeMobile);
  const isValidIndian = VALID_INDIAN_MOBILE_REGEX.test(normalized);

  const handleMobileChange = (val: string) => {
    const cleaned = normalizeIndianMobileInput(val);
    setLoginMobile(cleaned);
    onChangeMobile?.(cleaned);
    setTouched(true);
    if (cleaned.length === 0) {
      setErrorMsg(null);
    } else if (!/^[6-9]/.test(cleaned)) {
      setErrorMsg('Indian mobile number must start with 6, 7, 8, or 9');
    } else if (cleaned.length < 10) {
      setErrorMsg(`Enter ${10 - cleaned.length} more digit${10 - cleaned.length > 1 ? 's' : ''}`);
    } else {
      setErrorMsg(null);
    }
  };

  const handleTriggerOtp = () => {
    setTouched(true);
    if (!VALID_INDIAN_MOBILE_REGEX.test(normalized)) {
      if (normalized.length === 0) {
        setErrorMsg('Please enter your 10-digit Indian mobile number');
      } else if (!/^[6-9]/.test(normalized)) {
        setErrorMsg('Indian mobile number must start with 6, 7, 8, or 9');
      } else {
        setErrorMsg('Please enter a valid 10-digit Indian mobile number');
      }
      return;
    }
    setErrorMsg(null);
    requestOtp(normalized);
    setSending(true);
    setTimeout(() => {
      setSending(false);
      onSendOtp();
    }, 750);
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-[#FAF8FE] to-white flex flex-col justify-between pb-4 relative overflow-hidden">
      <div className="p-4 flex items-center justify-between z-10">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-10 h-10 rounded-xl bg-white border border-[#ECE8F4] shadow-xs flex items-center justify-center text-[#1A1625]"
        >
          <ChevronLeft size={20} />
        </button>
      </div>

      <div className="flex flex-col items-center text-center px-6 -mt-3 z-10">
        <div className="w-20 h-20 rounded-full bg-white shadow-lg flex items-center justify-center mb-3 border border-[#EFE9FA]">
          <BSRTCLogoIcon size={70} />
        </div>
        <h1 className="text-2xl font-extrabold text-[#521C8E]">Where Is My Bus</h1>
        <p className="text-xs text-[#1A1625] font-medium mt-0.5">Track Before You Travel</p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="mx-4 my-4 bg-white rounded-3xl p-5 shadow-[0_12px_36px_rgba(82,28,142,0.08)] border border-[#EFEAF8] z-10"
      >
        <h2 className="text-xl font-extrabold text-[#1A1625]">Welcome Back!</h2>
        <p className="text-xs text-[#7A7588] mt-0.5 mb-4">Login to continue your journey</p>

        <div
          className={`flex items-center border rounded-xl overflow-hidden bg-white transition-colors mb-1.5 ${
            errorMsg && touched
              ? 'border-[#DC2626] focus-within:border-[#DC2626]'
              : isValidIndian
              ? 'border-[#16A34A]/50 focus-within:border-[#521C8E]'
              : 'border-[#E5DFF3] focus-within:border-[#521C8E]'
          }`}
        >
          <div className="h-12 px-2.5 bg-[#F5F1FB] flex items-center gap-1.5 text-[#521C8E] shrink-0 border-r border-[#E5DFF3]">
            <Smartphone size={17} />
            <span className="text-xs font-extrabold tracking-tight">+91</span>
          </div>
          <input
            type="tel"
            inputMode="numeric"
            maxLength={14}
            value={normalized}
            onChange={(e) => handleMobileChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleTriggerOtp();
            }}
            placeholder="Enter 10-digit Mobile Number"
            className="w-full px-3 py-3 text-sm font-semibold text-[#1A1625] focus:outline-none tabular-nums tracking-wide"
          />
          {isValidIndian && (
            <motion.span
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="pr-3 text-[#16A34A] shrink-0"
              title="Valid Indian mobile number"
            >
              <CheckCircle2 size={17} />
            </motion.span>
          )}
        </div>

        <AnimatePresence mode="wait">
          {errorMsg ? (
            <motion.p
              key="err"
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-[11px] text-[#DC2626] font-medium mb-2 flex items-center gap-1"
            >
              <AlertCircle size={12} />
              <span>{errorMsg}</span>
            </motion.p>
          ) : (
            <motion.p
              key="hint"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-[10px] text-[#8A8696] font-medium mb-2"
            >
              {isValidIndian
                ? 'Valid Indian number (+91) · Ready for OTP'
                : '10-digit Indian mobile number starting with 6–9'}
            </motion.p>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between mb-4 mt-2">
          <div className="flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-[#22C55E] text-white text-[11px] font-bold flex items-center justify-center">
              W
            </span>
            <span className="text-sm font-medium text-[#1A1625]">WhatsApp Updates</span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={whatsappOptIn}
            onClick={() => setWhatsappOptIn(!whatsappOptIn)}
            className={`w-11 h-6 rounded-full p-0.5 transition-colors ${
              whatsappOptIn ? 'bg-[#521C8E]' : 'bg-slate-300'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                whatsappOptIn ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <button
          type="button"
          disabled={sending}
          onClick={handleTriggerOtp}
          className="w-full py-2 pl-2 pr-4 rounded-full bg-[#521C8E] hover:bg-[#3E136D] disabled:opacity-85 text-white font-semibold text-sm flex items-center justify-between shadow-md transition-all active:scale-[0.98]"
        >
          <span className="w-9 h-9 rounded-full bg-white text-[#521C8E] flex items-center justify-center">
            {sending ? <Loader2 size={18} className="animate-spin" /> : <ArrowRight size={18} />}
          </span>
          <span>{sending ? `Sending OTP to +91 ${normalized}...` : 'Send OTP'}</span>
          <ChevronsRight size={18} className="opacity-80" />
        </button>

        <div className="flex items-center gap-3 my-4">
          <div className="h-px flex-1 bg-slate-200" />
          <span className="text-xs text-[#8A8696]">or</span>
          <div className="h-px flex-1 bg-slate-200" />
        </div>

        <div className="bg-[#F5F1FB] rounded-xl p-3 flex items-start gap-2.5">
          <ShieldCheck size={18} className="text-[#521C8E] shrink-0 mt-0.5" />
          <p className="text-[11px] text-[#5C5868] leading-relaxed">
            We will send you a One Time Password (OTP) on this mobile number
          </p>
        </div>
      </motion.div>

      <div className="px-6 flex justify-center opacity-50 pointer-events-none -mt-2">
        <PurpleYellowCoachSvg className="w-60 h-28" grayscale />
      </div>
    </div>
  );
};

export const OtpScreen: React.FC<{
  mobileDisplay?: string;
  onBack: () => void;
  onHelp: () => void;
  onVerify: () => void;
}> = ({ mobileDisplay, onBack, onHelp, onVerify }) => {
  const { otpPhoneDisplay, completeLogin } = useAuth();
  const [digits, setDigits] = useState<string[]>(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(30);
  const [phase, setPhase] = useState<'waiting' | 'autofilling' | 'ready' | 'verifying' | 'error'>(
    'waiting',
  );
  const [otpError, setOtpError] = useState<string | null>(null);
  const [cycle, setCycle] = useState(0);

  const manualEditedRef = useRef(false);
  const onVerifyRef = useRef(() => {
    completeLogin();
    onVerify();
  });
  onVerifyRef.current = () => {
    completeLogin();
    onVerify();
  };

  useEffect(() => {
    const id = setInterval(() => {
      setTimer((t) => (t > 0 ? t - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [cycle]);

  // Realistic SMS OTP reception -> sequential auto-fill (917099) -> verification reload -> Home
  useEffect(() => {
    manualEditedRef.current = false;
    setDigits(['', '', '', '', '', '']);
    setPhase('waiting');
    setOtpError(null);

    const timeouts: ReturnType<typeof setTimeout>[] = [];

    // Wait briefly like waiting for incoming SMS
    timeouts.push(
      setTimeout(() => {
        if (manualEditedRef.current) return;
        setPhase('autofilling');
      }, 950),
    );

    // Cascade auto-fill digits 9, 1, 7, 0, 9, 9
    DEMO_OTP_DIGITS.forEach((digit, idx) => {
      timeouts.push(
        setTimeout(() => {
          if (manualEditedRef.current) return;
          setDigits((prev) => {
            const next = [...prev];
            next[idx] = digit;
            return next;
          });
        }, 1100 + idx * 125),
      );
    });

    // Brief realistic verification reload after OTP arrives
    timeouts.push(
      setTimeout(() => {
        if (manualEditedRef.current) return;
        setPhase('verifying');
      }, 1950),
    );

    timeouts.push(
      setTimeout(() => {
        if (manualEditedRef.current) return;
        onVerifyRef.current();
      }, 2800),
    );

    return () => {
      timeouts.forEach(clearTimeout);
    };
  }, [cycle]);

  const handleDigitTap = (num: string) => {
    manualEditedRef.current = true;
    setOtpError(null);
    setPhase('ready');
    setDigits((prev) => {
      const idx = prev.findIndex((d) => d === '');
      if (idx !== -1) {
        const next = [...prev];
        next[idx] = num;
        return next;
      }
      return [num, '', '', '', '', ''];
    });
  };

  const handleBackspace = () => {
    manualEditedRef.current = true;
    setOtpError(null);
    setPhase('ready');
    setDigits((prev) => {
      const filled = prev.map((d, i) => (d !== '' ? i : -1)).filter((i) => i !== -1);
      if (filled.length > 0) {
        const last = filled[filled.length - 1];
        const next = [...prev];
        next[last] = '';
        return next;
      }
      return prev;
    });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key >= '0' && e.key <= '9') {
        handleDigitTap(e.key);
      } else if (e.key === 'Backspace') {
        handleBackspace();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isComplete = digits.every((d) => d !== '');
  const enteredOtp = digits.join('');

  const handleContinue = () => {
    if (!isComplete || phase === 'verifying') return;
    if (enteredOtp !== DEMO_OTP_DIGITS.join('')) {
      setPhase('error');
      setOtpError('Invalid OTP. Please enter 917099 or tap Resend.');
      return;
    }
    setOtpError(null);
    setPhase('verifying');
    setTimeout(() => {
      onVerifyRef.current();
    }, 750);
  };

  const handleResend = () => {
    setTimer(30);
    setCycle((c) => c + 1);
  };

  const keypad = [
    { num: '1', sub: '' },
    { num: '2', sub: 'ABC' },
    { num: '3', sub: 'DEF' },
    { num: '4', sub: 'GHI' },
    { num: '5', sub: 'JKL' },
    { num: '6', sub: 'MNO' },
    { num: '7', sub: 'PQRS' },
    { num: '8', sub: 'TUV' },
    { num: '9', sub: 'WXYZ' },
  ];

  return (
    <div className="min-h-full bg-white flex flex-col justify-between">
      <div>
        <div className="p-4 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-10 h-10 rounded-xl bg-white border border-[#ECE8F4] shadow-xs flex items-center justify-center text-[#1A1625]"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            onClick={onHelp}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#E5DFF3] text-xs font-medium text-[#5C5868] hover:bg-[#F5F1FB]"
          >
            <HelpCircle size={14} />
            <span>Help</span>
          </button>
        </div>

        <div className="mx-3 rounded-3xl bg-gradient-to-b from-white to-[#F3EEFA] p-5 pb-6 border border-[#EFEAF8]">
          <h1 className="text-2xl font-bold text-[#1A1625]">Verification Code</h1>
          <p className="text-xs text-[#7A7588] mt-1 mb-4">
            We&apos;ve sent it via SMS to{' '}
            <span className="font-semibold text-[#1A1625] tabular-nums">
              {mobileDisplay || otpPhoneDisplay || USER_PROFILE.otpPhoneDisplay}
            </span>
          </p>

          {/* Live SMS Detection / Auto-fill Status Banner */}
          <AnimatePresence mode="wait">
            {phase === 'waiting' && (
              <motion.div
                key="waiting"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mb-3.5 px-3 py-2 rounded-xl bg-[#F5F1FB] border border-[#E5DFF3] text-[#521C8E] text-[11px] font-semibold flex items-center gap-2"
              >
                <Loader2 size={13} className="animate-spin shrink-0" />
                <span>Waiting for incoming SMS OTP...</span>
              </motion.div>
            )}
            {phase === 'autofilling' && (
              <motion.div
                key="autofilling"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mb-3.5 px-3 py-2 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] text-[#15803D] text-[11px] font-semibold flex items-center gap-2"
              >
                <MessageSquareText size={13} className="shrink-0" />
                <span>SMS received · Auto-filling OTP 917099</span>
              </motion.div>
            )}
            {phase === 'verifying' && (
              <motion.div
                key="verifying"
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="mb-3.5 px-3 py-2 rounded-xl bg-[#ECFDF5] border border-[#BBF7D0] text-[#15803D] text-[11px] font-semibold flex items-center gap-2"
              >
                <Loader2 size={13} className="animate-spin shrink-0" />
                <span>OTP verified (917099) · Signing you in...</span>
              </motion.div>
            )}
            {phase === 'error' && otpError && (
              <motion.div
                key="error"
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: [0, -5, 5, -3, 0] }}
                className="mb-3.5 px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-[#DC2626] text-[11px] font-semibold flex items-center gap-2"
              >
                <AlertCircle size={13} className="shrink-0" />
                <span>{otpError}</span>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="grid grid-cols-6 gap-2 mb-4">
            {digits.map((digit, i) => (
              <motion.div
                key={i}
                animate={
                  digit
                    ? { scale: [0.92, 1.07, 1], borderColor: phase === 'error' ? '#DC2626' : '#521C8E' }
                    : { scale: 1 }
                }
                transition={{ duration: 0.18 }}
                className={`h-12 rounded-xl flex items-center justify-center text-xl font-bold tabular-nums transition-all ${
                  digit
                    ? phase === 'error'
                      ? 'bg-red-50 text-[#DC2626] shadow-sm border border-[#DC2626]'
                      : 'bg-white text-[#1A1625] shadow-md border border-[#521C8E]/40'
                    : phase === 'waiting'
                    ? 'bg-[#E9E3F5]/80 text-[#8A8696] animate-pulse'
                    : 'bg-[#E9E3F5]/80 text-[#8A8696]'
                }`}
              >
                {digit}
              </motion.div>
            ))}
          </div>

          <p className="text-xs text-[#7A7588]">
            Didn&apos;t receive the code?{' '}
            <button
              type="button"
              onClick={handleResend}
              className="font-semibold text-[#521C8E] hover:underline"
            >
              {timer > 0 ? `Resend (${timer}s)` : 'Resend OTP'}
            </button>
          </p>
        </div>
      </div>

      <div className="px-4 mb-4">
        <button
          type="button"
          disabled={!isComplete || phase === 'verifying'}
          onClick={handleContinue}
          className="w-full py-2 pl-2 pr-4 rounded-full bg-[#521C8E] hover:bg-[#3E136D] disabled:opacity-60 text-white font-semibold text-sm flex items-center justify-between shadow-lg transition-all active:scale-[0.98]"
        >
          <span className="w-9 h-9 rounded-full bg-white text-[#521C8E] flex items-center justify-center">
            {phase === 'verifying' ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <ArrowRight size={18} />
            )}
          </span>
          <span>
            {phase === 'verifying'
              ? 'Verifying OTP...'
              : phase === 'waiting' || phase === 'autofilling'
              ? 'Auto-filling OTP...'
              : 'Continue'}
          </span>
          <ChevronsRight size={18} className="opacity-85" />
        </button>
      </div>

      <div className="bg-[#D5D8DF] px-2 pt-2 pb-4 grid grid-cols-3 gap-1.5">
        {keypad.map((k) => (
          <button
            key={k.num}
            type="button"
            onClick={() => handleDigitTap(k.num)}
            className="bg-white rounded-lg py-2 flex flex-col items-center justify-center shadow-xs active:bg-slate-100"
          >
            <span className="text-lg font-medium text-[#1A1625] leading-none">{k.num}</span>
            {k.sub && (
              <span className="text-[9px] font-semibold text-[#5C5868] tracking-widest mt-0.5">
                {k.sub}
              </span>
            )}
          </button>
        ))}
        <div />
        <button
          type="button"
          onClick={() => handleDigitTap('0')}
          className="bg-white rounded-lg py-3 flex items-center justify-center shadow-xs active:bg-slate-100 text-lg font-medium text-[#1A1625]"
        >
          0
        </button>
        <button
          type="button"
          onClick={handleBackspace}
          aria-label="Delete digit"
          className="rounded-lg py-3 flex items-center justify-center text-[#1A1625] active:bg-slate-300/60"
        >
          <Delete size={20} />
        </button>
      </div>
    </div>
  );
};
