import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  Clock,
  Download,
  Gift,
  Headphones,
  MapPin,
  PhoneCall,
  Share2,
  ShieldAlert,
  Smile,
  Sparkles,
  Star,
  Ticket,
  Wallet,
  X,
  XCircle,
  Armchair,
} from 'lucide-react';
import { NEARBY_STOPS } from '../../data/mockData';
import { PinkCoachSvg } from '../common/BusArtwork';
import { InAppOverlay } from '../common/InAppOverlay';

export const PinkBusConfirmModal: React.FC<{
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}> = ({ open, onCancel, onConfirm }) => {
  return (
    <InAppOverlay open={open} onClose={onCancel} variant="center">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border border-[#FBCFE8]">
        <div className="bg-[#FDF2F8] rounded-2xl py-4 px-6 mb-4 flex justify-center">
          <PinkCoachSvg className="w-40 h-24" />
        </div>
        <h2 className="text-xl font-bold text-[#F03881] mb-2">Are You Sure ?</h2>
        <p className="text-[15px] font-semibold text-[#1A1625] leading-snug mb-2">
          You are booking a seat on a Pink Bus Service.
        </p>
        <p className="text-xs text-[#7A7588] mb-6 leading-relaxed">
          This service is reserved exclusively for women passengers.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="py-3 px-4 rounded-full border border-[#F03881] text-[#F03881] font-semibold text-sm hover:bg-[#FDF2F8] transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="py-3 px-4 rounded-full bg-[#F03881] text-white font-semibold text-sm hover:bg-[#DB2777] shadow-md transition-colors"
          >
            Yes, Continue
          </button>
        </div>
      </div>
    </InAppOverlay>
  );
};

export const TicketActionsSheet: React.FC<{
  open: boolean;
  onClose: () => void;
  onDownload: () => void;
  onShare: () => void;
  onAddWallet: () => void;
  onCancelTicket: () => void;
  onSupport: () => void;
}> = ({ open, onClose, onDownload, onShare, onAddWallet, onCancelTicket, onSupport }) => {
  return (
    <InAppOverlay open={open} onClose={onClose} variant="sheet">
      <div className="bg-white rounded-t-3xl w-full p-5 pb-7 shadow-2xl">
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-4" />
        <h3 className="text-lg font-bold text-[#1A1625] mb-3">Ticket Actions</h3>
        <div className="divide-y divide-slate-100">
          <button
            type="button"
            onClick={onDownload}
            className="w-full py-3.5 flex items-center gap-3 text-left text-sm font-medium text-[#1A1625] hover:bg-slate-50 rounded-lg px-2"
          >
            <Download size={18} />
            <span>Download Ticket</span>
          </button>
          <button
            type="button"
            onClick={onShare}
            className="w-full py-3.5 flex items-center gap-3 text-left text-sm font-medium text-[#1A1625] hover:bg-slate-50 rounded-lg px-2"
          >
            <Share2 size={18} />
            <span>Share Ticket</span>
          </button>
          <button
            type="button"
            onClick={onAddWallet}
            className="w-full py-3.5 flex items-center gap-3 text-left text-sm font-medium text-[#1A1625] hover:bg-slate-50 rounded-lg px-2"
          >
            <Wallet size={18} />
            <span>Add to Wallet</span>
          </button>
          <button
            type="button"
            onClick={onCancelTicket}
            className="w-full py-3.5 flex items-center gap-3 text-left text-sm font-semibold text-[#DC2626] hover:bg-red-50 rounded-lg px-2"
          >
            <XCircle size={18} />
            <span>Cancel Ticket</span>
          </button>
          <button
            type="button"
            onClick={onSupport}
            className="w-full py-3.5 flex items-center gap-3 text-left text-sm font-medium text-[#1A1625] hover:bg-slate-50 rounded-lg px-2"
          >
            <Headphones size={18} />
            <span>Support</span>
          </button>
        </div>
      </div>
    </InAppOverlay>
  );
};

export const CancelConfirmModal: React.FC<{
  open: boolean;
  refundAmount: number;
  onKeep: () => void;
  onConfirmCancel: () => void;
}> = ({ open, refundAmount, onKeep, onConfirmCancel }) => {
  return (
    <InAppOverlay open={open} onClose={onKeep} variant="center">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl">
        <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-amber-50 flex items-center justify-center">
          <AlertTriangle size={34} className="text-amber-500 fill-amber-500 stroke-white" />
        </div>
        <h2 className="text-xl font-bold text-[#1A1625] mb-1">Confirm Cancellation</h2>
        <p className="text-sm text-[#7A7588] mb-4">Are you sure want to cancel this ticket?</p>
        <p className="text-xs text-[#7A7588] mb-0.5">Refund Amount</p>
        <p className="text-3xl font-extrabold text-[#16A34A] tabular-nums mb-5">₹{refundAmount}</p>
        <div className="space-y-3">
          <button
            type="button"
            onClick={onKeep}
            className="w-full py-3 rounded-full border border-[#521C8E] text-[#521C8E] font-semibold text-sm hover:bg-[#F5F1FB]"
          >
            Keep Ticket
          </button>
          <button
            type="button"
            onClick={onConfirmCancel}
            className="w-full py-3 rounded-full bg-[#DC2626] text-white font-semibold text-sm hover:bg-red-700 shadow-md"
          >
            Cancel &amp; Request Refund
          </button>
        </div>
      </div>
    </InAppOverlay>
  );
};

export const FeedbackModal: React.FC<{
  open: boolean;
  routeLabel: string;
  onSkip: () => void;
  onSubmit: (rating: number, tags: string[], comment: string) => void;
}> = ({ open, routeLabel, onSkip, onSubmit }) => {
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>(['Good Conductor', 'On Time']);
  const [comment, setComment] = useState('');

  const chips = [
    { label: 'Good Conductor', icon: <Smile size={14} /> },
    { label: 'Clean Bus', icon: <Sparkles size={14} /> },
    { label: 'On Time', icon: <Clock size={14} /> },
    { label: 'Easy Ticketing', icon: <Ticket size={14} /> },
    { label: 'Comfortable Ride', icon: <Armchair size={14} /> },
  ];

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag],
    );
  };

  return (
    <InAppOverlay open={open} onClose={onSkip} variant="sheet">
      <div className="bg-white rounded-t-3xl w-full p-5 pb-6 shadow-2xl max-h-[85vh] overflow-y-auto no-scrollbar">
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-3" />
        <div className="w-14 h-14 mx-auto rounded-full bg-[#16A34A] flex items-center justify-center text-white mb-3 shadow-md">
          <Check size={28} strokeWidth={3} />
        </div>
        <h2 className="text-xl font-bold text-center text-[#1A1625]">Journey Completed</h2>
        <p className="text-xs text-center text-[#7A7588] mb-3">How was your ride today?</p>
        <div className="bg-[#F5F1FB] rounded-xl py-2.5 px-4 text-center text-xs font-semibold text-[#1A1625] mb-4">
          {routeLabel}
        </div>

        <p className="text-sm font-semibold text-[#1A1625] mb-2">Rate Your Journey</p>
        <div className="flex items-center justify-center gap-3 mb-4">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className="p-1 transition-transform hover:scale-110"
              aria-label={`Rate ${star} stars`}
            >
              <Star
                size={30}
                className={
                  star <= rating
                    ? 'fill-[#FACC15] text-[#FACC15]'
                    : 'text-[#521C8E]'
                }
              />
            </button>
          ))}
        </div>

        <p className="text-sm font-semibold text-[#1A1625] mb-2">
          Quick Feedback <span className="text-xs font-normal text-[#7A7588]">(Select any)</span>
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {chips.map((chip) => {
            const active = selectedTags.includes(chip.label);
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => toggleTag(chip.label)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-[#521C8E] text-white border-[#521C8E]'
                    : 'bg-white text-[#521C8E] border-[#E5DFF3] hover:bg-[#F5F1FB]'
                }`}
              >
                {chip.icon}
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        <p className="text-sm font-semibold text-[#1A1625] mb-1.5">
          Add a comment <span className="text-xs font-normal text-[#7A7588]">(optional)</span>
        </p>
        <div className="relative mb-4">
          <textarea
            value={comment}
            maxLength={120}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share your feedback about the bus or staff..."
            rows={3}
            className="w-full rounded-xl border border-[#E5DFF3] p-3 text-xs text-[#1A1625] focus:outline-none focus:border-[#521C8E]"
          />
          <span className="absolute bottom-2 right-3 text-[11px] text-[#8A8696] tabular-nums">
            {comment.length}/120
          </span>
        </div>

        <div className="bg-[#F5F1FB] rounded-2xl p-3 flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#521C8E] shrink-0">
            <Gift size={20} />
          </div>
          <div>
            <p className="text-sm font-bold text-[#521C8E]">Earn 20 Points</p>
            <p className="text-xs text-[#7A7588]">Submit feedback and earn reward points</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onSkip}
            className="py-3 rounded-full border border-[#521C8E] text-[#521C8E] font-semibold text-sm hover:bg-[#F5F1FB]"
          >
            Skip
          </button>
          <button
            type="button"
            onClick={() => onSubmit(rating, selectedTags, comment)}
            className="py-3 rounded-full bg-[#521C8E] text-white font-semibold text-sm hover:bg-[#3E136D] shadow-md"
          >
            Submit Feedback
          </button>
        </div>
      </div>
    </InAppOverlay>
  );
};

export const NearbyStopsModal: React.FC<{
  open: boolean;
  onClose: () => void;
  onSelectStop: (stopName: string) => void;
}> = ({ open, onClose, onSelectStop }) => {
  return (
    <InAppOverlay open={open} onClose={onClose} variant="sheet">
      <div className="bg-white rounded-t-3xl w-full p-5 pb-7 shadow-2xl">
        <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto mb-3" />
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-lg font-bold text-[#521C8E]">Nearby Bus Stops · Patna</h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100">
            <X size={18} />
          </button>
        </div>
        <div className="space-y-2.5 max-h-72 overflow-y-auto no-scrollbar">
          {NEARBY_STOPS.map((stop) => (
            <button
              key={stop.name}
              type="button"
              onClick={() => onSelectStop(stop.name)}
              className="w-full flex items-center justify-between p-3 rounded-2xl border border-[#ECE8F4] hover:bg-[#F5F1FB] text-left transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#F3EEFA] text-[#521C8E] flex items-center justify-center">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#1A1625]">{stop.name}</p>
                  <p className="text-xs text-[#7A7588]">
                    {stop.distance} · {stop.buses}
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#16A34A]">{stop.nextEta}</span>
            </button>
          ))}
        </div>
      </div>
    </InAppOverlay>
  );
};

export const SosModal: React.FC<{
  open: boolean;
  onClose: () => void;
}> = ({ open, onClose }) => {
  const [triggered, setTriggered] = useState(false);
  return (
    <InAppOverlay
      open={open}
      onClose={() => {
        setTriggered(false);
        onClose();
      }}
      variant="center"
    >
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl">
        <div className="w-16 h-16 mx-auto rounded-full bg-red-50 text-[#DC2626] flex items-center justify-center mb-3">
          <ShieldAlert size={34} />
        </div>
        <h3 className="text-xl font-bold text-[#1A1625] mb-1">BSRTC Emergency SOS</h3>
        <p className="text-xs text-[#7A7588] mb-5">
          24x7 Patna Control Room &amp; Women Safety Helpline (112 / 1800-345-6191)
        </p>
        {triggered ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-xs text-emerald-800 font-medium mb-4">
            Live GPS coordinates shared with BSRTC Control Room &amp; Emergency Contact.
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setTriggered(true)}
            className="w-full py-3.5 rounded-full bg-[#DC2626] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg mb-3 hover:bg-red-700"
          >
            <PhoneCall size={18} />
            <span>Trigger Emergency Alert</span>
          </button>
        )}
        <button
          type="button"
          onClick={() => {
            setTriggered(false);
            onClose();
          }}
          className="w-full py-2.5 rounded-full border border-slate-200 text-sm font-semibold text-[#5C5868] hover:bg-slate-50"
        >
          Close
        </button>
      </div>
    </InAppOverlay>
  );
};
