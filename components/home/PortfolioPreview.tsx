'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { portfolio } from '@/lib/content'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { PrimaryButton } from '@/components/ui/Button'
import { ArrowUpRight } from 'lucide-react'

export function PortfolioPreview() {
  // Duplicate items for infinite scroll effect
  const items = [...portfolio.items, ...portfolio.items]

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-glow opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative mb-12">
        <SectionHeader
          title={portfolio.title}
          subtitle={portfolio.subtitle}
        />
      </div>

      {/* Carousel Container */}
      <div className="relative">
        <motion.div
          className="flex gap-6 px-6"
          animate={{
            x: [0, -320 * portfolio.items.length],
          }}
          transition={{
            x: {
              duration: 25,
              repeat: Infinity,
              ease: 'linear',
            },
          }}
          style={{ width: 'fit-content' }}
        >
          {items.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              className="flex-shrink-0 w-80"
            >
              <Link href={item.link || '#'} target="_blank" className="block">
                <div className="glass-card rounded-2xl overflow-hidden group h-full">
                  {/* Image */}
                  <div className="h-48 relative overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <div className="bg-white/10 backdrop-blur-sm rounded-full p-3">
                        <ArrowUpRight className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs px-2 py-1 rounded-full bg-accent-purple/10 text-accent-purple">
                        {item.category}
                      </span>
                      <span className="text-xs text-text-muted">
                        {item.industry}
                      </span>
                    </div>
                    
                    <h3 className="text-lg font-semibold text-text-primary mb-2 group-hover:text-accent-violet transition-colors">
                      {item.title}
                    </h3>
                    
                    <p className="text-text-secondary text-sm line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 text-center">
        <PrimaryButton href="/portfolio">
          View All Work
        </PrimaryButton>
      </div>
    </section>
  )
}
