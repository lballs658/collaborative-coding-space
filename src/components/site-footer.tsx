import { BrandMark, BrandName } from "@/components/brand";

const GOOGLE_MAPS_URL =
  "https://share.google/pd4jBGMBYCfQGCLKN";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row">
        <div className="flex items-center gap-2.5">
          <BrandMark className="h-8 w-10 shrink-0" />
          <BrandName className="text-base" />
        </div>
        <p className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 text-center text-sm text-white/75">
          <span>Mobile automotive electronics · NJ &amp; NYC ·</span>
          <a href="mailto:info@autolabsolutions.net" className="underline hover:text-white">
            info@autolabsolutions.net
          </a>
          <span>·</span>
          <a
            href="https://instagram.com/autolabllc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline hover:text-white"
          >
            @autolabllc
          </a>
          <span>· Mobile service only, no walk-ins ·</span>
          <a
            href={GOOGLE_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 underline hover:text-white"
          >
            Find us on Google Maps
          </a>
        </p>
        <p className="text-sm text-white/75">
          © {new Date().getFullYear()} Auto Lab Solutions
        </p>
      </div>
    </footer>
  );
}
