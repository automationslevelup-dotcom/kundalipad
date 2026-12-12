import Script from "next/script";

export function Analytics() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const src = process.env.NEXT_PUBLIC_UMAMI_SRC;
  const id = process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID;
  if (domain) return (
    <>
      <Script id="plausible-queue">{`window.plausible=window.plausible||function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}`}</Script>
      <Script src="https://plausible.io/js/script.js" data-domain={domain} strategy="afterInteractive" />
    </>
  );
  return src && id ? <Script src={src} data-website-id={id} strategy="afterInteractive" /> : null;
}
