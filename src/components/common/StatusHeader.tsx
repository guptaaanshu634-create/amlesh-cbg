import React from 'react';
import { Bell, ChevronLeft, MoreVertical, Heart } from 'lucide-react';

interface StatusHeaderProps {
  title?: string;
  subtitle?: string;
  onBack?: () => void;
  onNotifications?: () => void;
  hasUnread?: boolean;
  rightSlot?: React.ReactNode;
  showMenuDots?: boolean;
  onMenuDots?: () => void;
  showFavorite?: boolean;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
}

export const StatusHeader: React.FC<StatusHeaderProps> = ({
  title,
  subtitle,
  onBack,
  onNotifications,
  hasUnread = true,
  rightSlot,
  showMenuDots,
  onMenuDots,
  showFavorite,
  isFavorite,
  onToggleFavorite,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md px-4 pt-3 pb-2.5 flex items-center justify-between gap-2">
      <div className="w-11 flex justify-start shrink-0">
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="w-10 h-10 rounded-xl bg-white border border-[#ECE8F4] shadow-xs flex items-center justify-center text-[#1A1625] hover:bg-[#F5F1FB] transition-colors"
          >
            <ChevronLeft size={20} />
          </button>
        )}
      </div>

      <div className="flex-1 text-center min-w-0">
        {title && (
          <h1 className="text-[17px] font-bold text-[#521C8E] truncate leading-tight">
            {title}
          </h1>
        )}
        {subtitle && (
          <p className="text-[11px] text-[#7A7588] truncate mt-0.5">{subtitle}</p>
        )}
      </div>

      <div className="w-11 flex justify-end shrink-0">
        {rightSlot ? (
          rightSlot
        ) : showMenuDots ? (
          <button
            type="button"
            onClick={onMenuDots}
            aria-label="Ticket options"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#1A1625] hover:bg-slate-100"
          >
            <MoreVertical size={20} />
          </button>
        ) : showFavorite ? (
          <button
            type="button"
            onClick={onToggleFavorite}
            aria-label="Save bus"
            className="w-10 h-10 rounded-full bg-white border border-[#ECE8F4] shadow-xs flex items-center justify-center text-[#5C5868] hover:text-[#F03881]"
          >
            <Heart
              size={18}
              className={isFavorite ? 'fill-[#F03881] text-[#F03881]' : ''}
            />
          </button>
        ) : onNotifications ? (
          <button
            type="button"
            onClick={onNotifications}
            aria-label="Notifications"
            className="relative w-10 h-10 rounded-full bg-white border border-[#ECE8F4] shadow-xs flex items-center justify-center text-[#1A1625] hover:bg-[#F5F1FB]"
          >
            <Bell size={18} />
            {hasUnread && (
              <span className="absolute top-1.5 right-2 w-2 h-2 rounded-full bg-[#521C8E]" />
            )}
          </button>
        ) : null}
      </div>
    </header>
  );
};
