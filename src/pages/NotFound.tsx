import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import SEO from "@/components/SEO";
import { buildWhatsAppHref, WHATSAPP_DISPLAY, CHROME_WHATSAPP_PREFILLS } from "@/lib/whatsapp";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404:", location.pathname);
  }, [location.pathname]);

  return (
    <>
      <SEO
        title="Page Not Found — Photo Studio Network"
        description="This frame is unlisted or has moved. Explore the Visual Archive, accredited studios, or brief the desk directly."
        noindex
      />
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#faf9f7] px-6 py-24 text-center">
        <p className="text-xs uppercase tracking-[0.25em] text-stone-500">
          Photo Studio Network
        </p>
        <h1 className="mt-4 font-playfair text-7xl md:text-8xl text-stone-900">404</h1>
        <h2 className="mt-4 font-playfair text-2xl text-stone-800">
          This frame is unlisted or has moved.
        </h2>
        <p className="mt-4 max-w-xl leading-relaxed text-stone-600">
          The page or archive you are looking for may have been archived, rotated, or relocated.
          You can explore our accredited studios, review recent work, or brief our desk directly.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
          <Link
            to="/match"
            className="inline-flex items-center gap-2 rounded-full bg-yellow-700 px-6 py-3 font-semibold text-white hover:bg-yellow-800"
          >
            Brief the Desk
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            to="/talent"
            className="inline-flex items-center rounded-full border border-stone-300 px-6 py-3 font-semibold text-stone-800 hover:border-stone-400 hover:bg-white"
          >
            Accredited Studios
          </Link>
          <Link
            to="/work"
            className="inline-flex items-center text-stone-600 underline underline-offset-4 hover:text-stone-900"
          >
            Explore Visual Archive
          </Link>
        </div>

        <p className="mt-10">
          <Link
            to="/"
            className="text-sm text-stone-500 underline underline-offset-4 hover:text-stone-900"
          >
            ← Return to Home
          </Link>
        </p>

        <p className="mt-6 inline-flex items-center gap-1.5 text-sm text-stone-500">
          Need direct assistance? WhatsApp our desk:
          <a
            href={buildWhatsAppHref(CHROME_WHATSAPP_PREFILLS.NAVBAR_MOBILE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-medium text-stone-800 hover:text-yellow-800"
          >
            <MessageCircle className="h-4 w-4 text-yellow-700" aria-hidden="true" />
            {WHATSAPP_DISPLAY}
          </a>
        </p>
      </div>
    </>
  );
};

export default NotFound;
