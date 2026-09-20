import React from "react";
import { Link } from "react-router-dom";
import { RefreshCw, MessageCircle } from "lucide-react";
import { buildWhatsAppHref, CHROME_WHATSAPP_PREFILLS } from "@/lib/whatsapp";

interface State {
  hasError: boolean;
  error?: Error;
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[ErrorBoundary]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex min-h-screen items-center justify-center bg-[#faf9f7] px-6 text-stone-900">
          <div className="w-full max-w-lg rounded-xl border border-stone-200 bg-white p-8 text-center shadow-sm">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
              Photo Studio Network &middot; Desk Notice
            </p>
            <h1 className="mt-4 font-playfair text-4xl md:text-5xl">
              An unexpected disruption occurred
            </h1>
            <p className="mt-4 leading-relaxed text-stone-600">
              The application encountered an unexpected runtime exception. You can refresh the
              page to reload the application, or message our senior desk on WhatsApp for
              immediate assistance.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-700 px-6 py-3 font-semibold text-white hover:bg-yellow-800"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Reload Application
              </button>
              <a
                href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.ERROR_BOUNDARY)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-stone-300 px-6 py-3 font-semibold text-stone-800 hover:border-stone-400 hover:bg-stone-50"
              >
                <MessageCircle className="h-4 w-4 text-yellow-700" aria-hidden="true" />
                Message Desk on WhatsApp →
              </a>
            </div>

            <p className="mt-6">
              <Link
                to="/"
                className="text-sm text-stone-500 underline underline-offset-4 hover:text-stone-900"
              >
                ← Return to Collective Home
              </Link>
            </p>

            <details className="mt-6 text-left">
              <summary className="cursor-pointer text-xs uppercase tracking-[0.15em] text-stone-400 hover:text-stone-600">
                Technical Exception Reference (Desk Support)
              </summary>
              <pre className="mt-3 max-h-40 overflow-auto rounded-lg bg-stone-50 p-3 text-left font-mono text-[11px] leading-relaxed text-stone-500">
                {this.state.error?.message ?? "Unknown runtime exception"}
                {"\n"}
                {this.state.error?.stack ?? ""}
              </pre>
            </details>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
