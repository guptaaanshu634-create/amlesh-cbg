import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronRight,
  CreditCard,
  Download,
  Lock,
  Share2,
  ShieldCheck,
  Upload,
  Armchair,
} from 'lucide-react';
import {
  EPASS_CATEGORIES,
  USER_PROFILE,
} from '../data/mockData';
import { ActivePass, ActiveTicket, EPassCategory } from '../types/bus';
import { StatusHeader } from '../components/common/StatusHeader';
import { EPassAvatarSvg, QrCodeMatrix } from '../components/common/BusArtwork';
import { useAuth } from '../context/AuthContext';

/* ─────────────────────────── E-PASS LIST ─────────────────────────── */
export const EPassScreen: React.FC<{
  activePasses: ActivePass[];
  onBack: () => void;
  onApply: (category: EPassCategory) => void;
  onViewPass?: (pass: ActivePass) => void;
}> = ({ activePasses, onBack, onApply, onViewPass }) => {
  const themeStyles = {
    purple: {
      card: 'bg-[#F5F1FB] border-[#DDD6FE]',
      title: 'text-[#521C8E]',
      btn: 'bg-[#521C8E] hover:bg-[#3E136D]',
    },
    pink: {
      card: 'bg-[#FDF2F8] border-[#FBCFE8]',
      title: 'text-[#F03881]',
      btn: 'bg-[#F03881] hover:bg-[#DB2777]',
    },
    orange: {
      card: 'bg-[#FFF7ED] border-[#FED7AA]',
      title: 'text-[#EA580C]',
      btn: 'bg-[#EA580C] hover:bg-[#C2410C]',
    },
    green: {
      card: 'bg-[#F0FDF4] border-[#BBF7D0]',
      title: 'text-[#16A34A]',
      btn: 'bg-[#16A34A] hover:bg-[#15803D]',
    },
  };

  return (
    <div className="min-h-full bg-white pb-6">
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white border border-[#ECE8F4] flex items-center justify-center text-[#1A1625]"
          >
            ‹
          </button>
          <div>
            <h1 className="text-lg font-extrabold text-[#1A1625]">e-Pass</h1>
            <p className="text-xs text-[#7A7588]">Digital Travel Passes</p>
          </div>
        </div>
        <div className="w-14 h-12 rounded-2xl bg-[#F3EEFA] flex items-center justify-center text-[#521C8E]">
          <CreditCard size={24} />
        </div>
      </div>

      <div className="px-4 mt-2 space-y-3">
        {EPASS_CATEGORIES.map((cat) => {
          const style = themeStyles[cat.theme];
          return (
            <div
              key={cat.id}
              className={`rounded-2xl border p-3 flex items-center gap-3.5 ${style.card}`}
            >
              <EPassAvatarSvg type={cat.avatarType} />
              <div className="flex-1 min-w-0">
                <h2 className={`text-base font-extrabold ${style.title}`}>{cat.title}</h2>
                <p className="text-xs text-[#5C5868] mt-0.5 mb-2.5">{cat.description}</p>
                <button
                  type="button"
                  onClick={() => onApply(cat)}
                  className={`px-4 py-1.5 rounded-full text-white text-xs font-bold inline-flex items-center gap-1.5 shadow-xs ${style.btn}`}
                >
                  <span>Apply Now</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          );
        })}

        <h3 className="text-sm font-bold text-[#1A1625] pt-2">My Active Passes</h3>

        {activePasses.map((pass) => (
          <button
            key={pass.id}
            type="button"
            onClick={() => onViewPass?.(pass)}
            className="w-full text-left bg-[#F7F6FA] hover:bg-[#F1ECF9] rounded-2xl p-3 border border-[#ECE8F4] flex items-center justify-between gap-3 transition-colors"
          >
            <div className="flex items-center gap-3">
              <EPassAvatarSvg type="student" />
              <div>
                <h4 className="text-sm font-extrabold text-[#1A1625]">{pass.title}</h4>
                <p className="text-[11px] text-[#7A7588] mt-0.5">Valid Till</p>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs font-bold text-[#1A1625]">{pass.validTill}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#16A34A] text-[10px] font-bold">
                    • {pass.status}
                  </span>
                </div>
              </div>
            </div>
            <div className="p-1 bg-white rounded-lg border border-[#ECE8F4] shrink-0">
              <QrCodeMatrix seed={pass.passNumber} size={58} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

/* ─────────────────────────── ACTIVE E-PASS DETAIL ─────────────────────────── */
export const EPassDetailScreen: React.FC<{
  pass: ActivePass;
  onBack: () => void;
  onDownloadPass: () => void;
  onSharePass: () => void;
}> = ({ pass, onBack, onDownloadPass, onSharePass }) => {
  const { user } = useAuth();
  return (
    <div className="min-h-full bg-[#F9F8FC] pb-8">
      <StatusHeader
        title={pass.title}
        subtitle="BSRTC Digital Concession Pass"
        onBack={onBack}
      />
      <div className="px-4 mt-3 space-y-4">
        <div className="bg-white rounded-3xl overflow-hidden border border-[#ECE8F4] shadow-md">
          <div className="bg-[#521C8E] text-white p-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] text-white/80">Bihar State Road Transport</p>
              <h2 className="text-lg font-extrabold">{pass.title}</h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-[#ECFDF5] text-[#16A34A] text-xs font-bold">
              • {pass.status}
            </span>
          </div>

          <div className="p-5 flex flex-col items-center border-b border-dashed border-slate-200">
            <div className="p-3 rounded-2xl border border-[#ECE8F4] bg-[#FAF8FE]">
              <QrCodeMatrix seed={pass.passNumber} size={150} />
            </div>
            <p className="text-xs font-mono font-bold text-[#521C8E] mt-3">{pass.passNumber}</p>
            <p className="text-[11px] text-[#7A7588] mt-0.5">Scan at boarding on any BSRTC Patna City Bus</p>
          </div>

          <div className="p-4 grid grid-cols-2 gap-3 text-xs">
            <div>
              <p className="text-[#8A8696]">Pass Holder</p>
              <p className="font-bold text-[#1A1625] mt-0.5">{pass.holderName || user.name}</p>
            </div>
            <div>
              <p className="text-[#8A8696]">Valid Till</p>
              <p className="font-bold text-[#16A34A] mt-0.5">{pass.validTill}</p>
            </div>
            <div>
              <p className="text-[#8A8696]">Registered Phone</p>
              <p className="font-bold text-[#1A1625] mt-0.5 tabular-nums">{user.phone}</p>
            </div>
            <div>
              <p className="text-[#8A8696]">Zone Coverage</p>
              <p className="font-bold text-[#1A1625] mt-0.5">{user.location}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onDownloadPass}
            className="py-3 rounded-full border border-[#521C8E] text-[#521C8E] font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-[#F5F1FB]"
          >
            <Download size={15} />
            <span>Save Pass</span>
          </button>
          <button
            type="button"
            onClick={onSharePass}
            className="py-3 rounded-full bg-[#521C8E] text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow"
          >
            <Share2 size={15} />
            <span>Share Pass</span>
          </button>
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────── E-PASS APPLY 3-STEP ─────────────────────────── */
export const EPassApplyScreen: React.FC<{
  category: EPassCategory;
  onBack: () => void;
  onCompletePass: (newPass: ActivePass) => void;
}> = ({ category, onBack, onCompletePass }) => {
  const { user } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState(
    category.id === 'pink' ? 'Priya Kumari' : user.name || USER_PROFILE.name,
  );
  const [mobile, setMobile] = useState(user.phone.replace(/\D/g, '').slice(-10) || '9354730602');
  const [email, setEmail] = useState(user.email || USER_PROFILE.email);
  const [college, setCollege] = useState(
    category.id === 'student'
      ? user.college || USER_PROFILE.college
      : category.id === 'senior'
      ? 'Patna Sector-2'
      : 'Patna Municipal Ward 14',
  );
  const [studentId, setStudentId] = useState(
    category.id === 'student'
      ? user.studentId || USER_PROFILE.studentId
      : category.id === 'pink'
      ? 'AADHAAR-4582-9910'
      : category.id === 'senior'
      ? 'SC-PATNA-8821'
      : 'UDID-BR-2026-4412',
  );
  const [idUploaded, setIdUploaded] = useState(true);
  const [uploading, setUploading] = useState(false);

  const orgLabel =
    category.id === 'student'
      ? 'College/University Name'
      : category.id === 'senior'
      ? 'Residential Ward / City'
      : 'Address / Constituency';
  const idLabel =
    category.id === 'student'
      ? 'Student ID Number'
      : category.id === 'pink'
      ? 'Aadhaar / Voter ID'
      : category.id === 'senior'
      ? 'Senior Citizen / Aadhaar ID'
      : 'UDID Certificate Number';
  const uploadDocTitle =
    category.id === 'student'
      ? 'Upload Student ID Card'
      : category.id === 'pink'
      ? 'Upload Women Photo ID (Aadhaar)'
      : category.id === 'senior'
      ? 'Upload Age Proof / Senior ID'
      : 'Upload UDID / Disability Certificate';

  const handleUploadId = () => {
    setUploading(true);
    setIdUploaded(false);
    setTimeout(() => {
      setUploading(false);
      setIdUploaded(true);
    }, 650);
  };

  const handleSubmit = () => {
    if (step === 1) {
      setStep(2);
    } else if (step === 2) {
      setStep(3);
    } else {
      onCompletePass({
        id: `pass-${Date.now()}`,
        title: category.title,
        validTill: '30 June 2026',
        status: 'Active',
        holderName: fullName,
        passNumber: `BSRTC-${studentId}`,
      });
    }
  };

  return (
    <div className="min-h-full bg-white pb-8 flex flex-col justify-between">
      <div>
        <StatusHeader
          title={
            step === 2
              ? 'Verify Details'
              : step === 3
              ? 'Application Submitted'
              : `${category.title.replace(' Pass', '')} e-Pass`
          }
          subtitle={`Step ${step} of 3`}
          onBack={() => (step > 1 ? setStep((step - 1) as 1 | 2) : onBack())}
        />

        {/* Stepper */}
        <div className="px-10 my-4 flex items-center justify-between">
          {[1, 2, 3].map((num, idx) => (
            <React.Fragment key={num}>
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  step >= num
                    ? 'bg-[#521C8E] text-white'
                    : 'bg-[#F3EEFA] text-[#521C8E]'
                }`}
              >
                {num}
              </div>
              {idx < 2 && (
                <div
                  className={`flex-1 h-0.5 mx-1 ${
                    step > num ? 'bg-[#521C8E]' : 'bg-[#F3EEFA]'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="px-4">
          {step === 1 && (
            <div className="space-y-3">
              {[
                { label: 'Full Name', val: fullName, set: setFullName },
                { label: 'Mobile Number', val: mobile, set: setMobile },
                { label: 'Email Address', val: email, set: setEmail },
                { label: orgLabel, val: college, set: setCollege },
                { label: idLabel, val: studentId, set: setStudentId },
              ].map((field) => (
                <div key={field.label}>
                  <label className="block text-xs font-medium text-[#5C5868] mb-1">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    value={field.val}
                    onChange={(e) => field.set(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-[#E5DFF3] text-sm font-medium text-[#1A1625] focus:outline-none focus:border-[#521C8E]"
                  />
                </div>
              ))}

              <div className="pt-1">
                <p className="text-xs font-bold text-[#1A1625] mb-2">{uploadDocTitle}</p>
                <button
                  type="button"
                  onClick={handleUploadId}
                  className="w-full rounded-2xl border-2 border-dashed border-[#D8D0E8] p-4 flex items-center gap-3 text-left hover:bg-[#FAF8FE]"
                >
                  <div className="w-11 h-11 rounded-full bg-[#F3EEFA] text-[#521C8E] flex items-center justify-center shrink-0">
                    <Upload size={18} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#1A1625]">
                      {uploading
                        ? 'Scanning document...'
                        : idUploaded
                        ? 'ID Card Front Side ✓'
                        : 'Tap to upload ID Card Front Side'}
                    </p>
                    <p className="text-[11px] text-[#7A7588]">JPG, PNG or PDF (Max 5MB)</p>
                  </div>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 className="text-base font-bold text-[#1A1625] mb-3">
                Please verify your details
              </h2>
              <div className="rounded-2xl border border-[#E5DFF3] p-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#7A7588]">Pass Category</span>
                  <span className="font-bold text-[#521C8E]">{category.title}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7588]">Full Name</span>
                  <span className="font-semibold text-[#1A1625]">{fullName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7588]">Mobile Number</span>
                  <span className="font-semibold text-[#1A1625] tabular-nums">{mobile}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7588]">Email</span>
                  <span className="font-semibold text-[#1A1625]">{email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7588]">Institution</span>
                  <span className="font-semibold text-[#1A1625]">{college}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7588]">ID Number</span>
                  <span className="font-semibold text-[#1A1625] font-mono">{studentId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#7A7588]">Document</span>
                  <span className="font-bold text-[#16A34A]">Verified Preview Ready</span>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-6">
              <div className="w-16 h-16 rounded-full bg-[#16A34A] text-white flex items-center justify-center mx-auto mb-4 shadow-md">
                <Check size={32} strokeWidth={3} />
              </div>
              <h2 className="text-xl font-extrabold text-[#1A1625]">e-Pass Activated!</h2>
              <p className="text-xs text-[#7A7588] mt-1 mb-5">
                Your digital {category.title} is now active until 30 June 2026.
              </p>
              <div className="inline-block p-3 rounded-2xl border border-[#ECE8F4] bg-[#FAF8FE]">
                <QrCodeMatrix seed={`BSRTC-${studentId}`} size={130} />
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 mt-6">
        <button
          type="button"
          onClick={handleSubmit}
          className="w-full py-3.5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
        >
          <span>{step === 3 ? 'Done & View Passes' : 'Continue'}</span>
          <ChevronRight size={17} className="bg-white text-[#521C8E] rounded-full p-0.5" />
        </button>
        <p className="text-[11px] text-[#7A7588] flex items-center justify-center gap-1.5 mt-3">
          <Lock size={12} />
          <span>Your data is safe and secure</span>
        </p>
      </div>
    </div>
  );
};

/* ─────────────────────────── CANCELLATION SUMMARY ─────────────────────────── */
export const CancelSummaryScreen: React.FC<{
  ticket: ActiveTicket;
  onBack: () => void;
  onContinueCancellation: () => void;
}> = ({ ticket, onBack, onContinueCancellation }) => {
  const originalFare = ticket.fare;
  const charges = originalFare > 100 ? 79 : 0;
  const refundAmount = originalFare - charges;

  return (
    <div className="min-h-full bg-[#F9F8FC] pb-8">
      <StatusHeader title="Cancel Ticket" onBack={onBack} />

      <div className="px-4 mt-3 space-y-4">
        <div className="bg-white rounded-3xl overflow-hidden border border-[#ECE8F4] shadow-sm">
          <div className="bg-[#521C8E] text-white px-4 py-3 text-sm font-bold">
            Cancellation Summary
          </div>
          <div className="p-4">
            <h2 className="text-base font-extrabold text-[#1A1625]">{ticket.busName}</h2>
            <p className="text-xs text-[#5C5868] mt-0.5 pb-3 border-b border-slate-100">
              {ticket.from} → {ticket.to}
            </p>

            <div className="grid grid-cols-2 gap-3 pt-3 text-xs">
              <div>
                <p className="text-[#8A8696]">Passenger</p>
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
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-xs space-y-2.5 text-sm">
          <div className="flex justify-between text-[#7A7588]">
            <span>Original Fare</span>
            <span className="font-bold text-[#1A1625] tabular-nums">₹{originalFare}</span>
          </div>
          <div className="flex justify-between text-[#7A7588] pb-2.5 border-b border-dashed border-slate-200">
            <span>Cancellation Charges</span>
            <span className="font-bold text-[#DC2626] tabular-nums">-{charges}</span>
          </div>
          <div className="flex justify-between items-center font-extrabold text-base">
            <span className="text-[#16A34A]">Refund Amount</span>
            <span className="text-[#16A34A] tabular-nums">₹{refundAmount}</span>
          </div>
        </div>

        <div className="bg-[#F5F1FB] rounded-3xl p-4 space-y-2.5 text-xs">
          <h3 className="text-sm font-bold text-[#521C8E]">Cancellation Policy</h3>
          <div className="flex justify-between">
            <span className="text-[#5C5868]">✓ More than 24 hrs before departure:</span>
            <strong className="text-[#1A1625]">90% Refund</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5C5868]">✓ 12-24 hrs before departure:</span>
            <strong className="text-[#1A1625]">70% Refund</strong>
          </div>
          <div className="flex justify-between">
            <span className="text-[#5C5868]">✓ Less than 12 hrs before departure:</span>
            <strong className="text-[#1A1625]">No Refund</strong>
          </div>
        </div>

        <button
          type="button"
          onClick={onContinueCancellation}
          className="w-full py-3.5 rounded-full bg-[#521C8E] hover:bg-[#3E136D] text-white font-bold text-sm shadow-lg"
        >
          Continue Cancellation
        </button>
      </div>
    </div>
  );
};

/* ─────────────────────────── CANCELLATION PROCESSING ─────────────────────────── */
export const CancelProcessingScreen: React.FC<{
  onBack: () => void;
  onComplete: () => void;
}> = ({ onBack, onComplete }) => {
  const [step, setStep] = useState(1);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(2), 700);
    const t2 = setTimeout(() => setStep(3), 1300);
    const t3 = setTimeout(() => onComplete(), 1900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [onComplete]);

  const rows = [
    { num: 1, title: 'Cancelling Ticket' },
    { num: 2, title: 'Initiating Refund' },
    { num: 3, title: 'Updating Booking Status' },
  ];

  return (
    <div className="min-h-full bg-white pb-6">
      <StatusHeader title="Processing Cancellation" onBack={onBack} />

      <div className="px-4 mt-4 flex flex-col items-center">
        <div className="w-24 h-24 rounded-full border-4 border-[#EFE8FA] border-t-[#521C8E] flex items-center justify-center animate-spin-slow mb-4">
          <span className="text-3xl -rotate-0">🚌</span>
        </div>
        <h2 className="text-base font-bold text-[#1A1625] mb-5">Refund Request Submitted</h2>

        <div className="w-full bg-white rounded-3xl p-4 border border-[#ECE8F4] shadow-sm divide-y divide-slate-100">
          {rows.map((r) => {
            const active = step === r.num;
            const done = step > r.num;
            return (
              <div key={r.num} className="py-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                      done || active
                        ? 'bg-[#521C8E] text-white'
                        : 'border border-slate-300 text-[#8A8696]'
                    }`}
                  >
                    {done ? <Check size={14} /> : r.num}
                  </span>
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        done || active ? 'text-[#1A1625]' : 'text-[#8A8696]'
                      }`}
                    >
                      {r.title}
                    </p>
                    <p className="text-[11px] text-[#8A8696]">
                      {done ? 'Completed' : active ? 'In progress...' : 'Pending'}
                    </p>
                  </div>
                </div>
                {active && (
                  <span className="w-4 h-4 rounded-full border-2 border-[#521C8E] border-t-transparent animate-spin" />
                )}
              </div>
            );
          })}
        </div>

        <div className="w-full mt-4 bg-[#F5F1FB] rounded-2xl p-3.5 text-xs text-[#1A1625] leading-relaxed">
          Please do not close the application — we are processing your cancellation request
        </div>
      </div>
    </div>
  );
};

/* ─────────────────────────── CANCELLATION SUCCESS ─────────────────────────── */
export const CancelSuccessScreen: React.FC<{
  refundAmount: number;
  referenceId: string;
  onGoHome: () => void;
}> = ({ refundAmount, referenceId, onGoHome }) => {
  return (
    <div className="min-h-full bg-white pb-6">
      <StatusHeader title="Processing Cancellation" onBack={onGoHome} />

      <div className="px-4 mt-5 flex flex-col items-center">
        <div className="w-20 h-20 rounded-full bg-[#16A34A] text-white flex items-center justify-center shadow-lg mb-3">
          <Check size={40} strokeWidth={3} />
        </div>
        <h2 className="text-lg font-extrabold text-[#16A34A]">Ticket Cancelled</h2>
        <p className="text-xs font-semibold text-[#16A34A] mb-5">Refund Initiated</p>

        <div className="w-full bg-white rounded-3xl border border-[#ECE8F4] shadow-sm overflow-hidden mb-6">
          <div className="p-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-[#7A7588]">Refund Amount</span>
              <span className="font-extrabold text-[#16A34A] tabular-nums">₹{refundAmount}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7A7588]">Reference ID</span>
              <span className="font-bold text-[#1A1625] font-mono">{referenceId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#7A7588]">Expected Refund Time</span>
              <span className="font-bold text-[#1A1625]">3-5 Business Days</span>
            </div>
          </div>

          <div className="bg-[#F5F1FB] p-3.5 flex items-center gap-2.5 text-xs text-[#5C5868]">
            <ShieldCheck size={18} className="text-[#16A34A] shrink-0" />
            <span>The refund will be credited to your original payment mode.</span>
          </div>
        </div>

        <button
          type="button"
          onClick={onGoHome}
          className="w-full py-3 rounded-full border border-[#521C8E] text-[#521C8E] font-bold text-sm hover:bg-[#F5F1FB]"
        >
          Go Home
        </button>
      </div>
    </div>
  );
};
