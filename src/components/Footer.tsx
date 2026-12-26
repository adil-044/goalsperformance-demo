"use client";

export function Footer() {
  return (
    <footer className="bg-obsidian text-bone">
      <div className="site-wrap border-t border-bone/10 pb-10 pt-16">
        <p
          className="font-display text-[clamp(4.5rem,18vw,14rem)] font-extrabold uppercase leading-[0.8] tracking-tight text-bone/[0.08]"
          aria-hidden
        >
          GOALS
        </p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-bold uppercase tracking-wide">
              Goals Performance Centre
            </p>
            <p className="mt-2 text-sm text-bone/60">
              Cambridge, ON (Hespeler) · Waterloo Region
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="space-y-2 text-sm text-bone/75">
              <li>
                <a href="#chapters" className="hover:text-bone">
                  Assessment
                </a>
              </li>
              <li>
                <a href="#programs" className="hover:text-bone">
                  Programs
                </a>
              </li>
              <li>
                <a href="#marc" className="hover:text-bone">
                  Coach Marc
                </a>
              </li>
              <li>
                <a href="#centre" className="hover:text-bone">
                  The Centre
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-bone">
                  Book
                </a>
              </li>
            </ul>
          </nav>
          <div>
            <a
              href="https://www.instagram.com/marcstpierre33/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-bone/75 underline-offset-4 hover:text-bone hover:underline"
            >
              Instagram @marcstpierre33
            </a>
          </div>
          <div className="text-sm text-bone/60">
            <p>This is not the live Goals Performance Centre website.</p>
            <p className="mt-2">
              <a
                href="https://uptisement.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-rose underline-offset-4 hover:underline"
              >
                Demo preview built by Uptisement — uptisement.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
