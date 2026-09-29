import React from "react";
import { useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { LANG, isUrduReady } from "@/i18n";

/**
 * Under /ur, pages without written Urdu copy render in English (left-to-right),
 * carry a short notice, and stay out of the index until translated.
 */
const UrduPending: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { pathname } = useLocation();
  if (LANG !== "ur" || isUrduReady(pathname)) return <>{children}</>;
  return (
    <div lang="en" dir="ltr" className="leading-normal font-barlow">
      <Helmet>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <p lang="ur" dir="rtl" className="bg-sand px-6 pb-3 pt-24 text-center text-sm text-ink">
        یہ صفحہ ابھی اردو میں تیار ہو رہا ہے، فی الحال انگریزی میں دیکھیں۔
      </p>
      {children}
    </div>
  );
};

export default UrduPending;
