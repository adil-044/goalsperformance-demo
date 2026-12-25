"use client";

export function Footer() {
  return (
    <footer className="bg-charcoal text-white">
      <div className="site-wrap px-5 py-12 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-serif text-lg tracking-wide text-white">
              <span className="text-[#E8B4B5]">G</span>OALS PERFORMANCE CENTRE
            </p>
            <p className="mt-3 max-w-xs text-sm text-white/55">
              Cambridge, ON (Hespeler)
            </p>
            <a
              href="https://www.instagram.com/marcstpierre33/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm text-white/70 underline-offset-4 hover:text-white hover:underline"
            >
              Instagram @marcstpierre33
            </a>
          </div>

          <div className="text-sm text-white/55 sm:text-right">
            <p>
              Demo preview built by{" "}
              <a
                href="https://uptisement.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 underline-offset-4 hover:text-white hover:underline"
              >
                Uptisement
              </a>{" "}
              — uptisement.com
            </p>
            <p className="mt-2 text-xs text-white/40">
              Not the live Goals Performance Centre website.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
