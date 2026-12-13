import { Component, type ErrorInfo, type ReactNode } from 'react';
import { whatsappContactLink } from '../../features/order/message';

const RELOAD_FLAG = 'deeniyat.chunk-reload';

/** After a new deploy, an open tab may ask for page files that no longer exist. */
export const isChunkLoadError = (error: unknown): boolean => {
  const message = error instanceof Error ? `${error.name} ${error.message}` : String(error);
  return /dynamically imported module|Importing a module script failed|ChunkLoadError|Loading chunk|preload/i.test(
    message,
  );
};

/** Reloads the page once to pick up the new files; never loops. */
export const reloadOnceForNewVersion = (): boolean => {
  try {
    if (sessionStorage.getItem(RELOAD_FLAG)) return false;
    sessionStorage.setItem(RELOAD_FLAG, '1');
  } catch {
    return false;
  }
  window.location.reload();
  return true;
};

export const clearReloadFlag = (): void => {
  try {
    sessionStorage.removeItem(RELOAD_FLAG);
  } catch {
    // Ignore.
  }
};

type Props = { children: ReactNode; resetKey?: string };
type State = { error: unknown };

/**
 * Catches anything that crashes while a page renders, so visitors see a way forward
 * instead of a blank white screen.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: unknown): State {
    return { error };
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    if (isChunkLoadError(error) && reloadOnceForNewVersion()) return;
    console.error('Page crashed', error, info.componentStack);
  }

  componentDidUpdate(previous: Props) {
    // Moving to another page clears the error.
    if (this.state.error && previous.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  render() {
    if (!this.state.error) return this.props.children;

    return (
      <div role="alert" className="container-page py-20 text-center">
        <p className="eyebrow">Something went wrong</p>
        <h1 className="mt-3 text-[clamp(2rem,4vw,3rem)] leading-tight text-forest">
          This page didn&apos;t load properly.
        </h1>
        <p lang="bn" className="mt-3 text-[15px] text-ink-soft">
          পেজটি ঠিকমতো লোড হয়নি। আবার চেষ্টা করুন, অথবা হোয়াটসঅ্যাপে অর্ডার দিন।
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2.5">
          <button type="button" onClick={() => window.location.reload()} className="btn btn-primary">
            Reload the page
          </button>
          <a href={whatsappContactLink()} target="_blank" rel="noreferrer" className="btn btn-secondary">
            Order on WhatsApp
          </a>
        </div>
      </div>
    );
  }
}
