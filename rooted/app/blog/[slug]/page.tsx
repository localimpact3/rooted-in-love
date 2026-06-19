'use client'
import { use } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getPostBySlug, getRelatedPosts } from '@/lib/blog-data'

const easing = [0.25, 0.46, 0.45, 0.94] as const

function renderContent(text: string) {
  const paragraphs = text.trim().split(/\n\n+/)
  return paragraphs.map((para, i) => {
    const boldLine = para.match(/^\*\*(.+)\*\*$/)
    if (boldLine) {
      return <h3 key={i} className="font-playfair text-2xl md:text-3xl text-warm-black italic mt-12 mb-5">{boldLine[1]}</h3>
    }
    if (para.startsWith('*') && para.endsWith('*') && !para.slice(1).startsWith('*')) {
      return <p key={i} className="blog-sign-off">{para.slice(1, -1)}</p>
    }
    const parts = para.split(/(\*\*[^*]+\*\*)/)
    return (
      <p key={i} className="font-lato text-lg leading-relaxed text-charcoal/85 mb-0">
        {parts.map((part, j) =>
          part.startsWith('**') && part.endsWith('**')
            ? <strong key={j} className="font-semibold text-warm-black">{part.slice(2, -2)}</strong>
            : part
        )}
      </p>
    )
  })
}

export default function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params)
  const post = getPostBySlug(slug)
  if (!post) notFound()

  const related = getRelatedPosts(slug, 3)

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[75vh] min-h-[520px] flex items-end pb-0 overflow-hidden">
        <Image src={post.image} alt={post.title} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-warm-black/20 via-warm-black/40 to-warm-black/95" />
        <div className="grain absolute inset-0 pointer-events-none" />
        <motion.div
          className="relative z-10 w-full max-w-4xl mx-auto px-6 pb-16"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: easing }}
        >
          <Link href="/blog" className="font-lato text-xs tracking-widest uppercase text-cream/60 hover:text-cream transition-colors mb-8 inline-block">
            ← Back to Journal
          </Link>
          <p className="section-label text-terracotta mb-5">{post.category}</p>
          <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl text-cream italic leading-tight mb-6 max-w-3xl">
            {post.title}
          </h1>
          <div className="flex items-center gap-4 font-lato text-sm text-cream/55">
            <span>{post.date}</span>
            <span className="text-terracotta">·</span>
            <span>{post.readTime}</span>
          </div>
        </motion.div>
      </section>

      {/* Crisis resources — top banner */}
      {(post.hasCrisisLine || post.hasDVLine) && (
        <div className="bg-warm-black px-6 py-5 border-b border-terracotta/20">
          <div className="max-w-4xl mx-auto flex flex-col sm:flex-row gap-4">
            {post.hasDVLine && (
              <div className="crisis-callout flex-1">
                <p className="font-lato text-sm leading-relaxed text-cream/80">
                  <span className="text-terracotta font-semibold">National DV Hotline</span> — Call <strong className="text-cream">1-800-799-7233</strong> or text <strong className="text-cream">START to 88788</strong>. Available 24/7, free &amp; confidential.
                </p>
              </div>
            )}
            {post.hasCrisisLine && (
              <div className="crisis-callout flex-1">
                <p className="font-lato text-sm leading-relaxed text-cream/80">
                  <span className="text-terracotta font-semibold">988 Suicide &amp; Crisis Lifeline</span> — Call or text <strong className="text-cream">988</strong> anytime. You are not alone.
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Content */}
      <article className="bg-cream px-6 py-20">
        <motion.div
          className="max-w-3xl mx-auto blog-content space-y-7"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: easing }}
        >
          {renderContent(post.content)}
        </motion.div>
      </article>

      {/* Divider */}
      <div className="bg-cream px-6 pb-8">
        <div className="max-w-3xl mx-auto">
          <div className="h-px bg-gradient-to-r from-transparent via-terracotta/40 to-transparent" />
        </div>
      </div>

      {/* Full crisis resource section at bottom */}
      {(post.hasCrisisLine || post.hasDVLine) && (
        <section className="bg-warm-black px-6 py-16">
          <div className="max-w-3xl mx-auto">
            <p className="section-label text-terracotta mb-8 text-center">Resources &amp; Help</p>
            <div className="grid sm:grid-cols-2 gap-6">
              {post.hasDVLine && (
                <div className="crisis-callout">
                  <p className="font-lato text-sm leading-loose text-cream/80">
                    <span className="text-terracotta font-semibold block mb-2 text-base">National Domestic Violence Hotline</span>
                    Call <strong className="text-cream">1-800-799-7233</strong><br />
                    TTY: 1-800-787-3224<br />
                    Text <strong className="text-cream">START to 88788</strong><br />
                    Chat at <span className="text-terracotta">thehotline.org</span><br />
                    <em className="text-cream/50 text-xs mt-2 block">Free. Confidential. Available 24/7.</em>
                  </p>
                </div>
              )}
              {post.hasCrisisLine && (
                <div className="crisis-callout">
                  <p className="font-lato text-sm leading-loose text-cream/80">
                    <span className="text-terracotta font-semibold block mb-2 text-base">988 Suicide &amp; Crisis Lifeline</span>
                    Call or text <strong className="text-cream text-lg">988</strong><br />
                    Chat at <span className="text-terracotta">988lifeline.org</span><br /><br />
                    <em className="text-cream/50 text-xs">Free. Confidential. Always available.</em>
                    <em className="text-cream/40 text-xs block mt-3">Dedicated to Brandon — missed every day.</em>
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Related posts */}
      <section className="bg-sand py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="section-label mb-4 text-center">More from the Journal</p>
          <h2 className="font-playfair text-4xl text-warm-black italic text-center mb-14">Keep reading</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {related.map((p, i) => (
              <motion.article
                key={p.slug}
                className="group bg-cream rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1, ease: easing }}
              >
                <Link href={`/blog/${p.slug}`} className="block relative overflow-hidden h-52">
                  <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-warm-black/40 to-transparent" />
                </Link>
                <div className="p-6">
                  <p className="section-label text-terracotta mb-3">{p.category}</p>
                  <h3 className="font-playfair text-xl text-warm-black italic leading-snug mb-3 group-hover:text-terracotta transition-colors">
                    <Link href={`/blog/${p.slug}`}>{p.title}</Link>
                  </h3>
                  <p className="font-lato text-sm text-charcoal/65 leading-relaxed mb-5">{p.excerpt}</p>
                  <Link href={`/blog/${p.slug}`} className="font-lato text-xs tracking-widest uppercase text-terracotta hover:text-warm-black transition-colors">
                    Read →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
