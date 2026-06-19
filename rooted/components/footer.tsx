import Link from 'next/link'
import Image from 'next/image'

export default function Footer() {
  return (
    <footer className="bg-warm-black text-cream">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-3 gap-14">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <Image
              src="https://galaxy-prod.tlcdn.com/view/user_33Na1T8tOTtZus85Wbu8qJGv18V/5badde8d82034bbdb7548f6e7f584af5.png"
              alt="Rooted in Love"
              width={44} height={44}
            />
            <span className="font-dancing text-2xl text-cream">Rooted in Love</span>
          </div>
          <p className="font-lato text-cream/60 text-sm leading-relaxed mb-6">
            A journal of plants, animals, honest stories, and the belief that the broken place is never the end.
          </p>
          <p className="font-dancing text-xl text-sand/50">
            Rooted in Faith. Rooted in Hope.<br />Rooted in Love.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <p className="section-label text-terracotta mb-6">Explore</p>
          <nav className="flex flex-col gap-3">
            {[
              { href: '/', label: 'Home' },
              { href: '/blog', label: 'Journal' },
              { href: '/blog?category=Plants', label: 'The Plants' },
              { href: '/blog?category=Animals+%26+Rescue', label: 'Animal Rescue' },
              { href: '/blog/one-year-later', label: "Miranda's Story" },
            ].map(link => (
              <Link
                key={link.href}
                href={link.href}
                className="font-lato text-sm text-cream/60 hover:text-terracotta transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Causes */}
        <div>
          <p className="section-label text-terracotta mb-6">Causes We Support</p>
          <div className="space-y-5">
            <div>
              <p className="font-lato text-sm font-semibold text-cream/80 mb-1">Animal Rescue</p>
              <p className="font-lato text-xs text-cream/50 leading-relaxed">A portion of every plant sale goes directly to rescuing animals in need.</p>
            </div>
            <div>
              <p className="font-lato text-sm font-semibold text-cream/80 mb-1">Suicide Prevention — 988</p>
              <p className="font-lato text-xs text-cream/50 leading-relaxed">In memory of Brandon. Call or text <span className="text-terracotta font-bold">988</span> anytime.</p>
            </div>
            <div>
              <p className="font-lato text-sm font-semibold text-cream/80 mb-1">Domestic Violence</p>
              <p className="font-lato text-xs text-cream/50 leading-relaxed">Help is always available. Call <span className="text-terracotta">1-800-799-7233</span> or text START to 88788.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Crisis callout bar */}
      <div className="border-t border-terracotta/20 px-8 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-6 items-start sm:items-center">
          <div className="flex-1 crisis-callout">
            <p className="font-lato text-xs text-cream/70 leading-relaxed">
              <span className="text-terracotta font-semibold">Domestic Violence Hotline:</span> Call or text <strong className="text-cream">1-800-799-7233</strong> · Text <strong className="text-cream">START to 88788</strong> · thehotline.org
            </p>
          </div>
          <div className="flex-1 crisis-callout">
            <p className="font-lato text-xs text-cream/70 leading-relaxed">
              <span className="text-terracotta font-semibold">988 Suicide &amp; Crisis Lifeline:</span> Call or text <strong className="text-cream">988</strong> · 988lifeline.org — <em>For Brandon.</em>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5 px-8 py-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between gap-4">
          <p className="font-lato text-xs text-cream/30">© 2026 Rooted in Love. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <Image
              src="https://galaxy-prod.tlcdn.com/view/user_33Na1T8tOTtZus85Wbu8qJGv18V/62c51bf5d4ff45feb3c54755333ac95e.png"
              alt="Embrace the Suck"
              width={22} height={22}
              className="opacity-50"
            />
            <p className="font-lato text-xs text-cream/30">Embrace the Suck™ — a succulent line in memory of Brandon Young</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
