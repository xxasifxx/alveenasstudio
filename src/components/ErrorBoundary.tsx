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
        <div className="min-h-screen flex items-center justify-center bg-black text-white px-6">
          <div className="max-w-lg text-center">
            <h1 className="font-ballet text-6xl gold-text-gradient mb-4">Oh no</h1>
            <p className="text-gray-300 mb-6 font-playfair">
              Something went wrong while loading this page. Our team has been notified.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="/"
                className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-2 rounded-full font-semibold"
              >
                Return Home
              </a>
              <a
                href="https://wa.me/923460346072"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 px-6 py-2 rounded-full"
              >
                Contact us on WhatsApp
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