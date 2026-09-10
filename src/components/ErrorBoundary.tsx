import React from "react";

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
        <div className="min-h-screen flex items-center justify-center bg-[#faf9f7] text-stone-900 px-6">
          <div className="max-w-lg text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-3">
              Photo Studio Network
            </p>
            <h1 className="font-playfair text-5xl md:text-6xl mb-4">Something went wrong</h1>
            <p className="text-stone-600 mb-8">
              This page failed to load. Refresh to try again, or message the network
              desk on WhatsApp and we&rsquo;ll help you directly.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/"
                className="bg-yellow-700 hover:bg-yellow-800 text-white px-6 py-3 rounded-full font-semibold"
              >
                Return Home
              </a>
              <a
                href="https://wa.me/923275324081"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-stone-300 text-stone-800 hover:border-stone-400 hover:bg-white px-6 py-3 rounded-full font-semibold"
              >
                WhatsApp the Desk
              </a>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
