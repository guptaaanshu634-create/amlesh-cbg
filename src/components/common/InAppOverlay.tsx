import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';

interface InAppOverlayProps {
  open: boolean;
  onClose?: () => void;
  variant?: 'center' | 'sheet';
  children: React.ReactNode;
}

export const InAppOverlay: React.FC<InAppOverlayProps> = ({
  open,
  onClose,
  variant = 'sheet',
  children,
}) => {
  const [target, setTarget] = useState<HTMLElement | null>(null);

  useEffect(() => {
    setTarget(document.getElementById('app-overlay-root'));
  }, [open]);

  const content = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className={`absolute inset-0 z-50 bg-black/45 backdrop-blur-xs flex justify-center ${
            variant === 'center' ? 'items-center p-4' : 'items-end'
          }`}
        >
          <motion.div
            initial={variant === 'center' ? { opacity: 0, scale: 0.94, y: 8 } : { y: '100%' }}
            animate={variant === 'center' ? { opacity: 1, scale: 1, y: 0 } : { y: 0 }}
            exit={variant === 'center' ? { opacity: 0, scale: 0.95, y: 6 } : { y: '100%' }}
            transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full flex justify-center"
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (target) {
    return createPortal(content, target);
  }

  return content;
};
