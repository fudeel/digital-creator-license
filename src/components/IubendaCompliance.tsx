// src/components/IubendaCompliance.tsx
import Script from 'next/script';

export default function IubendaCompliance() {
  return (
    <>
      <div className="fixed bottom-4 right-4 z-[9999] flex flex-col items-end gap-2">
        <a
          href="https://www.iubenda.com/privacy-policy/78045673"
          className="iubenda-white iubenda-noiframe iubenda-embed"
          title="Privacy Policy"
        >
          Privacy Policy
        </a>
        <a
          href="https://www.iubenda.com/privacy-policy/78045673/cookie-policy"
          className="iubenda-white iubenda-noiframe iubenda-embed"
          title="Cookie Policy"
        >
          Cookie Policy
        </a>
      </div>
      <Script
        src="https://cdn.iubenda.com/iubenda.js"
        strategy="afterInteractive"
      />
    </>
  );
}
