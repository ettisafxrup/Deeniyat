import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Check, X } from 'lucide-react';

type ToastOptions = {
  actionLabel?: string;
  onAction?: () => void;
  duration?: number;
};

type ToastState = ToastOptions & {
  id: number;
  message: string;
};

type ToastContextValue = {
  showToast: (message: string, options?: ToastOptions) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timer = useRef<number | null>(null);

  const clearTimer = () => {
    if (timer.current !== null) {
      window.clearTimeout(timer.current);
      timer.current = null;
    }
  };

  const showToast = useCallback((message: string, options: ToastOptions = {}) => {
    clearTimer();
    const next = { ...options, message, id: Date.now() };
    setToast(next);
    timer.current = window.setTimeout(() => setToast(null), options.duration ?? 3600);
  }, []);

  useEffect(() => clearTimer, []);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-[70] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-[4px] border border-forest/15 bg-forest px-4 py-3 text-paper shadow-[0_18px_50px_rgba(11,36,25,0.28)]"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-paper/15">
            <Check className="h-3.5 w-3.5" />
          </span>
          <p className="min-w-0 flex-1 text-[13px] font-medium leading-snug">{toast.message}</p>
          {toast.actionLabel && (
            <button
              type="button"
              onClick={() => {
                toast.onAction?.();
                setToast(null);
              }}
              className="shrink-0 text-[12px] font-semibold text-brass-soft underline underline-offset-4"
            >
              {toast.actionLabel}
            </button>
          )}
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="shrink-0 rounded-full p-1 text-paper/60 transition-colors hover:bg-paper/10 hover:text-paper"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used inside ToastProvider');
  return context;
}
