'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts } from '@/lib/blog-data'

const easing = [0.25, 0.46, 0.45, 0.94] as const

function FadeUp({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.9, delay, ease: easing }}
    >
      {children}
    </motion.div>
  )
}

// SVG icons for causes
const PawIcon = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
    <circle cx="20" cy="26" r="9" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="9" cy="17" r="4" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="31" cy="17" r="4" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="14" cy="11" r="3" stroke="currentColor" strokeWidth="1.5"/>
    <circle cx="26" cy="11" r="3" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
)
const LeafIcon = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
    <path d="M20 34 C20 34 6 26 6 14 C6 8 12 4 20 4 C28 4 34 8 34 14 C34 26 20 34 20 34Z" stroke="currentColor" strokeWidth="1.5"/>
    <line x1="20" y1="34" x2="20" y2="16" stroke="currentColor" strokeWidth="1.5"/>
    <line x1="20" y1="22" x2="14" y2="16" stroke="currentColor" strokeWidth="1.5"/>
    <line x1="20" y1="18" x2="26" y2="13" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
)
const HeartIcon = () => (
  <svg viewBox="0 0 40 40" className="w-10 h-10" fill="none">
    <path d="M20 32 L8 20 C5 17 5 12 8 9 C11 6 16 6 19 9 L20 10 L21 9 C24 6 29 6 32 9 C35 12 35 17 32 20 Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    <line x1="20" y1="22" x2="20" y2="32" stroke="currentColor" strokeWidth="1.5"/>
  </svg>
)

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  // Featured = launch post; side = travel + thriving posts
  const featured = blogPosts.find(p => p.slug === 'one-year-later') || blogPosts[0]
  const side = [
    blogPosts.find(p => p.slug === 'rooted-enough-to-wander') || blogPosts[7],
    blogPosts.find(p => p.slug === 'i-didnt-just-survive-im-thriving') || blogPosts[6],
  ]

  const causes = [
    {
      icon: <PawIcon />,
      title: "Animal Rescue",
      body: "Every creature deserves a corner. A portion of every plant sale goes directly to rescuing animals in need.",
      href: "/blog/every-creature-deserves-a-corner",
    },
    {
      icon: <LeafIcon />,
      title: "Suicide Prevention",
      body: "Named for Brandon, the Embrace the Suck™ collection funds suicide prevention. Nobody survives the drought alone.",
      href: "/blog/built-to-break-and-bloom-anyway",
    },
    {
      icon: <HeartIcon />,
      title: "Domestic Violence",
      body: "Survivors deserve to know they are not alone and the other side is more beautiful than they can imagine.",
      href: "/blog/one-year-later",
    },
  ]

  return (
    <main className="overflow-x-hidden">
      {/* ═══════════════════════════════════════
          HERO — Parallax golden field
      ═══════════════════════════════════════ */}
      <section ref={heroRef} className="relative h-screen min-h-[680px] flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <Image
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&fit=crop&q=90"
            alt="Golden field"
            fill priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-warm-black/60 via-warm-black/30 to-warm-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-warm-black/40 via-transparent to-warm-black/20" />
        </motion.div>
        <div className="grain absolute inset-0 pointer-events-none" />

        <motion.div
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
          style={{ opacity: heroOpacity }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: easing }}
            className="mb-8"
          >
            <Image
              src="https://galaxy-prod.tlcdn.com/view/user_33Na1T8tOTtZus85Wbu8qJGv18V/5badde8d82034bbdb7548f6e7f584af5.png"
              alt="Rooted in Love"
              width={110} height={110}
              className="mx-auto drop-shadow-2xl"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: easing }}
            className="section-label text-cream/70 mb-5"
          >
            A Journal of Plants, Animals & Making a Difference
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.45, ease: easing }}
            className="font-playfair text-5xl sm:text-7xl md:text-8xl text-cream italic leading-[1.05] mb-8"
          >
            Rooted in Love
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65, ease: easing }}
            className="font-lato text-lg sm:text-xl text-cream/80 max-w-xl mx-auto leading-relaxed mb-10"
          >
            Stories from the soil — about growth, grief, wild places, and what it means to keep going.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.85, ease: easing }}
            className="flex flex-wrap gap-4 justify-center"
          >
            <Link href="/blog" className="btn-ghost">Read the Blog</Link>
            <Link href="#about" className="font-lato text-sm tracking-widest uppercase text-cream/70 border border-cream/30 px-7 py-3.5 hover:border-cream/70 hover:text-cream transition-all duration-300">
              Our Story
            </Link>
          </motion.div>
        </motion.div>

        {/* scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <svg width="24" height="40" viewBox="0 0 24 40" className="opacity-50">
            <rect x="1" y="1" width="22" height="38" rx="11" stroke="white" strokeWidth="1.5" fill="none" />
            <motion.rect
              x="10" y="7" width="4" height="8" rx="2" fill="white"
              animate={{ y: [7, 18, 7], opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            />
          </svg>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          MANIFESTO STRIP
      ═══════════════════════════════════════ */}
      <section className="bg-warm-black py-24 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: easing }}
            className="h-px bg-gradient-to-r from-transparent via-terracotta to-transparent mb-16"
          />
          <FadeUp>
            <blockquote className="font-playfair text-3xl sm:text-4xl md:text-5xl text-cream italic leading-tight tracking-tight">
              "The broken place is not the end.
              <br /><span className="text-terracotta">It is where the roots begin.</span>"
            </blockquote>
          </FadeUp>
          <FadeUp delay={0.2}>
            <p className="font-dancing text-2xl text-sand/60 mt-8">— Miranda</p>
          </FadeUp>
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: 0.3, ease: easing }}
            className="h-px bg-gradient-to-r from-transparent via-terracotta to-transparent mt-16"
          />
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CAUSES WE SUPPORT — 3-column
      ═══════════════════════════════════════ */}
      <section className="bg-cream py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeUp className="text-center mb-16">
            <p className="section-label mb-4">Causes We Support</p>
            <h2 className="font-playfair text-4xl md:text-5xl text-warm-black italic leading-tight">
              Love in action
            </h2>
            <p className="font-lato text-charcoal/65 text-lg mt-5 max-w-xl mx-auto leading-relaxed">
              Every purchase, every story, every seed planted here gives back to the causes closest to this brand's heart.
            </p>
          </FadeUp>

          <div className="grid md:grid-cols-3 gap-10 md:gap-8">
            {causes.map((cause, i) => (
              <motion.div
                key={cause.title}
                className="group text-center"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.15, ease: easing }}
              >
                {/* Icon circle */}
                <div className="w-20 h-20 rounded-full border border-terracotta/30 flex items-center justify-center mx-auto mb-7 text-terracotta group-hover:bg-terracotta group-hover:text-cream transition-all duration-500">
                  {cause.icon}
                </div>
                {/* Divider line */}
                <motion.div
                  className="w-8 h-px bg-terracotta/50 mx-auto mb-6"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.15 + 0.3 }}
                />
                <h3 className="font-playfair text-2xl text-warm-black italic mb-4">{cause.title}</h3>
                <p className="font-lato text-charcoal/70 leading-relaxed mb-6 text-[15px]">{cause.body}</p>
                <Link
                  href={cause.href}
                  className="font-lato text-xs tracking-widest uppercase text-terracotta hover:text-warm-black transition-colors"
                >
                  Learn more →
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          ABOUT — Split with full-bleed image
      ═══════════════════════════════════════ */}
      <section id="about" className="grid md:grid-cols-2 min-h-[640px]">
        <motion.div
          className="relative overflow-hidden min-h-[420px]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: easing }}
        >
          <Image
            src="https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=900&fit=crop&q=85"
            alt="Succulents in teacups"
            fill className="object-cover img-hover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-cream/20" />
        </motion.div>

        <motion.div
          className="bg-cream flex items-center px-10 md:px-16 py-20"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: easing }}
        >
          <div className="max-w-lg">
            <p className="section-label mb-6">Our Story</p>
            <h2 className="font-playfair text-4xl md:text-5xl text-warm-black italic leading-tight mb-8">
              Started at a pond in Boonville, Kentucky.
            </h2>
            <div className="font-lato text-charcoal/80 text-lg leading-relaxed space-y-5">
              <p>
                Brandon rolled two wooden farm spools across a field so I'd have a beautiful place to propagate plants overlooking my favorite view. We planted succulents in rescued teacups and donated every dollar to animal rescue.
              </p>
              <p>
                Brandon named this whole thing before it had a name. We lost him to suicide in 2022. This brand exists because of him — carrying a dream he believed in before it was anything.
              </p>
              <p>
                I'm launching Rooted in Love on June 19, 2026 — exactly one year after the worst day of my life became the beginning of the best chapter.
              </p>
            </div>
            <div className="mt-10">
              <Link href="/blog/one-year-later" className="btn-primary">Read Miranda's Story</Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          FULL-BLEED QUOTE — Wildflower field
      ═══════════════════════════════════════ */}
      <section className="relative h-[70vh] min-h-[480px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1920&fit=crop&q=85"
          alt="Wildflower field"
          fill className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-warm-black/30 via-warm-black/50 to-warm-black/75" />
        <div className="grain absolute inset-0 pointer-events-none" />
        <FadeUp className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="font-playfair text-4xl sm:text-5xl md:text-6xl text-cream italic leading-tight">
            Wild. Rooted. <br />Wandering with purpose.
          </p>
          <p className="font-lato text-cream/70 text-lg mt-8 leading-relaxed">
            Plants. Animals. Honest stories. Big causes.<br />
            All of it grown from love.
          </p>
        </FadeUp>
      </section>

      {/* ═══════════════════════════════════════
          BLOG EDITORIAL GRID
      ═══════════════════════════════════════ */}
      <section className="bg-sand py-28 px-6">
        <div className="max-w-7xl mx-auto">
          <FadeUp className="mb-16">
            <p className="section-label mb-4">From the Journal</p>
            <h2 className="font-playfair text-5xl md:text-6xl text-warm-black italic leading-tight max-w-xl">
              Stories worth sitting with
            </h2>
          </FadeUp>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Featured post */}
            <motion.div
              className="lg:col-span-2 group relative overflow-hidden rounded-sm min-h-[520px] flex flex-col justify-end"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: easing }}
            >
              <Image src={featured.image} alt={featured.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-warm-black/90 via-warm-black/40 to-transparent" />
              <div className="relative z-10 p-8 md:p-10">
                <p className="section-label text-terracotta mb-3">{featured.category}</p>
                <h3 className="font-playfair text-3xl md:text-4xl text-cream italic leading-tight mb-4">{featured.title}</h3>
                <p className="font-lato text-cream/70 mb-6 leading-relaxed">{featured.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="font-lato text-sm text-cream/50">{featured.date} · {featured.readTime}</span>
                  <Link href={`/blog/${featured.slug}`} className="btn-ghost text-sm">Read Story →</Link>
                </div>
              </div>
            </motion.div>

            {/* Side posts */}
            <div className="flex flex-col gap-8">
              {side.map((post, i) => post && (
                <motion.div
                  key={post.slug}
                  className="group relative overflow-hidden rounded-sm flex-1 min-h-[240px] flex flex-col justify-end"
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: i * 0.15, ease: easing }}
                >
                  <Image src={post.image} alt={post.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-black/85 via-warm-black/30 to-transparent" />
                  <div className="relative z-10 p-6">
                    <p className="section-label text-terracotta mb-2">{post.category}</p>
                    <h3 className="font-playfair text-xl md:text-2xl text-cream italic leading-snug mb-3">{post.title}</h3>
                    <Link href={`/blog/${post.slug}`} className="font-lato text-xs tracking-widest uppercase text-cream/60 hover:text-terracotta transition-colors">
                      Read →
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <FadeUp delay={0.2} className="mt-12 text-center">
            <Link href="/blog" className="btn-primary">View All Stories</Link>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          THE PLANTS — Dark garden section
      ═══════════════════════════════════════ */}
      <section className="relative min-h-[600px] flex items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1445354742033-d03e19ae14d4?w=1920&fit=crop&q=85"
          alt="Garden"
          fill className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-warm-black/90 via-warm-black/70 to-warm-black/10" />
        <div className="grain absolute inset-0 pointer-events-none" />
        <div className="relative z-10 px-8 md:px-20 py-24 max-w-2xl">
          <FadeUp>
            <p className="section-label text-terracotta mb-6">The Plants</p>
            <h2 className="font-playfair text-5xl md:text-6xl text-cream italic leading-tight mb-8">
              Grown from almost nothing.
            </h2>
            <p className="font-lato text-cream/75 text-lg leading-relaxed mb-10">
              Succulents, propagations, rare varieties, and everything in a teacup. Plant care guides, propagation how-tos, and the philosophy behind growing things slowly.
            </p>
            <Link href="/blog?category=Plants" className="btn-ghost">Explore Plants</Link>
          </FadeUp>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          THE CAUSES — Three full-bleed cards
      ═══════════════════════════════════════ */}
      <section className="grid md:grid-cols-3 min-h-[560px]">
        {/* Animal Rescue */}
        <motion.div
          className="relative overflow-hidden min-h-[380px] flex items-end"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: easing }}
        >
          <Image
            src="https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=800&fit=crop&q=85"
            alt="Animals"
            fill className="object-cover img-hover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-black/88 via-warm-black/30 to-transparent" />
          <div className="relative z-10 p-8 md:p-10">
            <PawIcon />
            <h3 className="font-playfair text-3xl text-cream italic leading-tight mt-4 mb-3">
              Animal Rescue
            </h3>
            <p className="font-lato text-cream/70 text-sm leading-relaxed mb-6">
              Every creature deserves a corner — and every plant sale sends a portion to rescue animals who need one.
            </p>
            <Link href="/blog/every-creature-deserves-a-corner" className="font-lato text-xs tracking-widest uppercase text-cream/60 hover:text-terracotta transition-colors">
              Our rescue story →
            </Link>
          </div>
        </motion.div>

        {/* Suicide Prevention / Embrace the Suck */}
        <motion.div
          className="relative overflow-hidden min-h-[380px] flex items-end bg-warm-black"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.1, ease: easing }}
        >
          <Image
            src="https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=800&fit=crop&q=85"
            alt="Succulents"
            fill className="object-cover img-hover opacity-75"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-black via-warm-black/65 to-transparent" />
          <div className="relative z-10 p-8 md:p-10">
            <div className="flex items-center gap-3 mb-1">
              <Image
                src="https://galaxy-prod.tlcdn.com/view/user_33Na1T8tOTtZus85Wbu8qJGv18V/62c51bf5d4ff45feb3c54755333ac95e.png"
                alt="Embrace the Suck"
                width={40} height={40}
                className="drop-shadow-lg"
              />
              <span className="section-label text-terracotta">Embrace the Suck™</span>
            </div>
            <h3 className="font-playfair text-3xl text-cream italic leading-tight mt-3 mb-3">
              Suicide Prevention
            </h3>
            <p className="font-lato text-cream/70 text-sm leading-relaxed mb-4">
              Named by Brandon. Carried in love. Every succulent funds suicide prevention — because nobody survives the drought alone.
            </p>
            <div className="border border-terracotta/50 rounded-sm px-4 py-3 mb-5 bg-terracotta/10">
              <p className="font-lato text-xs text-cream/85">
                <span className="text-terracotta font-semibold">988 Lifeline</span> — call or text <strong className="text-cream">988</strong> anytime.
              </p>
            </div>
            <Link href="/blog/built-to-break-and-bloom-anyway" className="font-lato text-xs tracking-widest uppercase text-cream/60 hover:text-terracotta transition-colors">
              Brandon's story →
            </Link>
          </div>
        </motion.div>

        {/* Domestic Violence */}
        <motion.div
          className="relative overflow-hidden min-h-[380px] flex items-end"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2, ease: easing }}
        >
          <Image
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&fit=crop&q=85"
            alt="Hope and survival"
            fill className="object-cover img-hover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-warm-black/88 via-warm-black/40 to-transparent" />
          <div className="relative z-10 p-8 md:p-10">
            <HeartIcon />
            <h3 className="font-playfair text-3xl text-cream italic leading-tight mt-4 mb-3">
              Domestic Violence
            </h3>
            <p className="font-lato text-cream/70 text-sm leading-relaxed mb-4">
              Survivors deserve to know the other side exists — and that it is more beautiful than they can imagine from where they stand now.
            </p>
            <div className="border border-terracotta/50 rounded-sm px-4 py-3 mb-5 bg-terracotta/10">
              <p className="font-lato text-xs text-cream/85">
                <span className="text-terracotta font-semibold">DV Hotline</span> — call or text <strong className="text-cream">1-800-799-7233</strong>
              </p>
            </div>
            <Link href="/blog/one-year-later" className="font-lato text-xs tracking-widest uppercase text-cream/60 hover:text-terracotta transition-colors">
              Miranda's story →
            </Link>
          </div>
        </motion.div>
      </section>

      {/* ═══════════════════════════════════════
          FINAL CTA — Landscape full-bleed
      ═══════════════════════════════════════ */}
      <section className="relative h-[60vh] min-h-[440px] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&fit=crop&q=85"
          alt="Landscape"
          fill className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-warm-black/40 via-warm-black/55 to-warm-black/80" />
        <div className="grain absolute inset-0 pointer-events-none" />
        <FadeUp className="relative z-10 text-center px-6">
          <p className="font-dancing text-3xl text-sand/80 mb-5">Rooted in Faith. Rooted in Hope.</p>
          <h2 className="font-playfair text-5xl md:text-6xl lg:text-7xl text-cream italic">
            Rooted in Love.
          </h2>
          <div className="mt-10 flex gap-5 justify-center flex-wrap">
            <Link href="/blog" className="btn-ghost">Start Reading</Link>
            <Link href="mailto:hello@rootedinlove.com" className="font-lato text-sm tracking-widest uppercase text-cream/60 border border-cream/30 px-7 py-3.5 hover:border-cream/60 hover:text-cream transition-all duration-300">
              Say Hello
            </Link>
          </div>
        </FadeUp>
      </section>
    </main>
  )
}
