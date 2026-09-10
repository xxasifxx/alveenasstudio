import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SEO from "@/components/SEO";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <SEO
        title="Page Not Found | Photo Studio Network"
        description="The page you were looking for couldn't be found."
        noindex
      />
      <div className="min-h-screen flex items-center justify-center bg-[#faf9f7] px-6 pt-24">
        <div className="text-center max-w-xl">
          <p className="text-xs uppercase tracking-[0.25em] text-stone-500 mb-3">
            Photo Studio Network
          </p>
          <h1 className="font-playfair text-7xl md:text-8xl text-stone-900 mb-4">404</h1>
          <p className="text-lg text-stone-600 mb-8">
            This page has moved or never existed. Let&rsquo;s get you back on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/match"
              className="bg-yellow-700 hover:bg-yellow-800 text-white px-6 py-3 rounded-full font-semibold"
            >
              Get Matched
            </Link>
            <Link
              to="/talent"
              className="border border-stone-300 text-stone-800 hover:border-stone-400 hover:bg-white px-6 py-3 rounded-full font-semibold"
            >
              Browse Members
            </Link>
            <Link
              to="/"
              className="text-stone-600 hover:text-stone-900 underline underline-offset-4 px-6 py-3"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
