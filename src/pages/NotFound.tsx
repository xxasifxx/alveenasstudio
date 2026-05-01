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
        title="Page Not Found | Photo Studio"
        description="The page you were looking for couldn't be found."
        noindex
      />
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black px-6 pt-24">
        <div className="text-center max-w-xl">
          <h1 className="font-ballet text-7xl md:text-8xl gold-text-gradient mb-4">404</h1>
          <p className="text-xl text-gray-300 mb-8 font-playfair italic">
            This page has wandered off. Let's get you back to something beautiful.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/" className="bg-yellow-500 hover:bg-yellow-600 text-black px-6 py-3 rounded-full font-semibold">
              Return Home
            </Link>
            <Link to="/lahore-wedding-photographer" className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 px-6 py-3 rounded-full">
              Lahore Weddings
            </Link>
            <Link to="/islamabad-wedding-photographer" className="border border-yellow-400 text-yellow-400 hover:bg-yellow-400/10 px-6 py-3 rounded-full">
              Islamabad Weddings
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default NotFound;
