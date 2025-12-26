 'use client'
import site from '../content/site.json'
import Clock from './Clock'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <div className="grid-12 py-16">
      <div className="col-span-12 md:col-span-7">
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
          className="text-6xl md:text-[120px] leading-tight tracking-tight uppercase"
        >
          {site.heroTitle}
        </motion.h1>
      </div>
      <div className="col-span-12 md:col-span-5">
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          className="text-sm"
        >
          {site.heroSubtitle}
        </motion.p>
        <div className="mt-4 text-sm"><Clock /></div>
      </div>
    </div>
  )
}
