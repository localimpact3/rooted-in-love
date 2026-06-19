'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { blogPosts } from '@/lib/blog-data'

const categories = ['All', 'Introduction', 'Plants', 'Plants & Making a Difference', 'Animals & Rescue', 'Living Naturally', 'Making a Difference', 'Travel']
const easing = [0.25, 0.46, 0.45, 0.94] as const

export default function BlogPage() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? blogPosts : blogPosts.filter(p => p.category === active)

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[440px] flex items-end pb-16 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1416900532924-ab0e23ae5f1e?w=1920&fit=crop&q=85"
          alt="Blog"
          fill priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-warm-black/30 via-warm-black/50 to-warm-black/90" />
        <div className="grain absolute inset-0 pointer-events-none" />
        <div className="relative z-10 px-8 max-w-4xl mx-auto w-full">
          <motion.p
            className="section-label text-terracotta mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: easing }}
          >
            The Journal
          </motion.p>
          <motion.h1
            className="font-playfair text-6xl md:text-7xl text-cream italic leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: easing }}
          >
            Stories from the soil
          </motion.h1>
          <motion.p
            className="font-lato text-cream/70 text-lg mt-5 max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: easing }}
          >
            Plants, animals, honest conversations, wild places, and the belief that the broken place is never the end.
          </motion.p>
        </div>
      </section>

      {/* Category filter */}
      <section className="bg-cream border-b border-sand sticky top-[72px] z-20 py-4 px-6 overflow-x-auto">
        <div className="flex gap-3 max-w-7xl mx-auto whitespace-nowrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`font-lato text-xs tracking-widest uppercase px-5 py-2.5 rounded-sm border transition-all duration-300 ${
                active === cat
                  ? 'bg-terracotta text-cream border-terracotta'
                  : 'border-sand text-charcoal/60 hover:border-terracotta hover:text-terracotta'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Post grid */}
      <section className="bg-sand py-20 px-6 min-h-[60vh]">
        <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: easing }}
              className="group bg-cream rounded-sm overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col"
            >
              <Link href={`/blog/${post.slug}`} className="block relative overflow-hidden h-56">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-warm-black/40 to-transparent" />
                <span className="absolute top-4 left-4 section-label text-cream/90 bg-warm-black/50 px-3 py-1 rounded-sm text-[10px]">
                  {post.category}
                </span>
              </Link>
              <div className="p-7 flex flex-col flex-1">
                <h2 className="font-playfair text-2xl text-warm-black italic leading-tight mb-3 group-hover:text-terracotta transition-colors duration-300">
                  <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="font-lato text-charcoal/70 leading-relaxed mb-5 flex-1">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-auto pt-5 border-t border-sand">
                  <span className="font-lato text-xs text-charcoal/50">{post.date} · {post.readTime}</span>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-lato text-xs tracking-widest uppercase text-terracotta hover:text-warm-black transition-colors"
                  >
                    Read →
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  )
}
