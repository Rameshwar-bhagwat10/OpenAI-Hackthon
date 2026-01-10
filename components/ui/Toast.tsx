'use client';

import { useEffect, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

type ToastType = 'success' | 'error' | 'warning' | 'info';

interface ToastProps {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
  onClose: (id: string) => void;
}

const typeStyles: Record<ToastType, { bg: string; border: string; Icon: LucideIcon }> = {
  success: {
    bg: 'bg-emerald-50',
    border: 'border-emerald-200',
    Icon: CheckCircle,
  },
  error: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    Icon: XCircle,
  },
  warning: {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    Icon: AlertTriangle,
  },
  info: {
    bg: 'bg-sky-50',
    border: 'border-sky-200',
    Icon: Info,
  },
};

const typeTextColors: Record<ToastType, string> = {
  success: 'text-emerald-700',
  error: 'text-red-700',
  warning: 'text-orange-700',
  info: 'text-sky-700',
};

export default function Toast({ id, type, message, duration = 4000, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const styles = typeStyles[type];

  const handleClose = useCallback(() => {
    setIsLeaving(true);
    setTimeout(() => {
      onClose(id);
    }, 200);
  }, [id, onClose]);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      handleClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, handleClose]);

  return (
    <div
      className={`
        flex items-center gap-3 px-4 py-3
        rounded-xl border shadow-soft
        transition-all duration-200
        ${styles.bg} ${styles.border}
        ${isVisible && !isLeaving ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4'}
      `}
      role="alert"
    >
      <styles.Icon className={`w-5 h-5 ${typeTextColors[type]}`} />
      <p className={`flex-1 text-sm font-medium ${typeTextColors[type]}`}>{message}</p>
      <button
        onClick={handleClose}
        className={`p-1 rounded-lg hover:bg-black/5 transition-colors ${typeTextColors[type]}`}
        aria-label="Close notification"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
