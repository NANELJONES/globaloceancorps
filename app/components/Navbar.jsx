"use client"
import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useLenis } from 'lenis/react'
import { AnimatePresence, motion } from 'framer-motion'

const navLinks = [
  { label: 'About', href: '#un-directive' },
  { label: 'Mission', href: '#mission' },
  { label: 'What We Do', href: '#what-we-do' },
  { label: 'Initiatives', href: '#initiatives' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const lenis = useLenis()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (e, href) => {
    e.preventDefault()
    setOpen(false)
    if (lenis) {
      lenis.scrollTo(href, { offset: -80 })
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-background/90 backdrop-blur-md border-b border-white/15' : 'bg-transparent'
      }`}
    >
      <div className="max-w-[1600px] mx-auto px-8 md:px-12 lg:px-16 h-16 md:h-20 flex items-center justify-between">
        <a href="#top" onClick={(e) => scrollTo(e, '#top')} className="flex items-center gap-3">
          <Image src="/Logo.png" alt="Global Ocean Corps" width={44} height={44} className="rounded-full" />
          <span className="font-semibold text-base md:text-lg">Global Ocean Corps</span>
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollTo(e, link.href)}
              className="text-sm text-white/85 hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <Link href="mailto:COESSING@GMAIL.COM" className="btn-primary">
            Contact Us
          </Link>
        </div>

        <button
          className="lg:hidden p-2"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round">
            {open ? (
              <path d="M6 6L18 18M18 6L6 18" />
            ) : (
              <path d="M4 7H20M4 12H20M4 17H20" />
            )}
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="lg:hidden bg-background/95 backdrop-blur-md border-b border-white/15"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex flex-col px-8 py-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollTo(e, link.href)}
                  className="text-white/90 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <Link href="mailto:COESSING@GMAIL.COM" className="btn-primary w-fit">
                Contact Us
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
