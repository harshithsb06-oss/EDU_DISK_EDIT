import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Icon } from './Icon'
import { BrandLogo } from './BrandLogo'
import { useTheme } from '../context/ThemeContext'
import { useTranslation } from '../context/LanguageContext'

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { theme, isDark, toggleTheme } = useTheme()
  const { lang, setLang, toggleLang, t } = useTranslation()

  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)
  const drawerRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Keyboard Accessibility: Escape closes menu, trap Tab focus, restore focus on close
  useEffect(() => {
    if (!menuOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus()
    }, 30)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setMenuOpen(false)
        setTimeout(() => menuButtonRef.current?.focus(), 0)
        return
      }

      if (e.key === 'Tab' && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (!focusable.length) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => {
      clearTimeout(focusTimer)
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [menuOpen])

  const closeMenuAndRestoreFocus = () => {
    setMenuOpen(false)
    setTimeout(() => menuButtonRef.current?.focus(), 0)
  }

  const navLinks = [
    { label: t('nav.home', 'Home'), href: '#hero' },
    { label: t('nav.features', 'Features'), href: '#features' },
    { label: t('nav.howItWorks', 'How it works'), href: '#platform' },
    { label: t('nav.campuses', 'Campuses'), href: '#institutions' },
    { label: t('nav.faq', 'FAQ'), href: '#faq' },
    { label: t('nav.services', 'Services'), href: '#services' },
  ]

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 dark:bg-[#0a0f1d]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 shadow-[0_4px_20px_-4px_rgba(42,47,255,0.08)] py-2.5 sm:py-3'
            : 'bg-white/85 dark:bg-[#0a0f1d]/85 backdrop-blur-xs border-b border-slate-100/90 dark:border-slate-800/80 py-3 sm:py-4 md:py-5'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-3 sm:px-6 md:px-10 flex items-center justify-between gap-2">
          {/* Logo (protected with shrink-0 so it never crushes on 320px/375px screens) */}
          <a
            href="#hero"
            className="shrink-0 inline-flex items-center rounded-xl p-1 bg-white dark:bg-white/95 shadow-2xs hover:opacity-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff]/50"
            aria-label="EduDisk home"
          >
            <BrandLogo heightClass="h-7 sm:h-9 md:h-10" />
          </a>

          {/* Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1 bg-slate-100/80 dark:bg-slate-800/80 p-1.5 rounded-full border border-slate-200/60 dark:border-slate-700/60 shadow-xs"
          >
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-slate-600 dark:text-slate-300 hover:text-[#2a2fff] dark:hover:text-[#6d75ff] hover:bg-white dark:hover:bg-slate-700/80 px-3.5 py-1.5 rounded-full transition-all text-[13px] xl:text-[14px] font-semibold hover:shadow-2xs whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            {/* Compact Single-Button Language Toggle on Mobile (< sm) */}
            <button
              type="button"
              onClick={toggleLang}
              className="sm:hidden inline-flex items-center justify-center min-w-[44px] h-11 px-2.5 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[12px] font-bold text-[#2a2fff] dark:text-[#93c5fd] shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff]"
              aria-label={lang === 'en' ? 'Switch language to Kannada' : 'Switch language to English'}
            >
              {lang === 'en' ? 'ಕನ್ನಡ' : 'EN'}
            </button>

            {/* Full Language Switcher Pill on sm+ */}
            <div className="hidden sm:flex items-center bg-slate-100 dark:bg-slate-800/90 p-1 rounded-full border border-slate-200 dark:border-slate-700 shadow-2xs text-[12px] font-bold">
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  lang === 'en'
                    ? 'bg-[#2a2fff] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                aria-label="Switch to English"
                aria-pressed={lang === 'en'}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('kn')}
                className={`px-2.5 py-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  lang === 'kn'
                    ? 'bg-[#2a2fff] text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
                aria-label="Switch to Kannada"
                aria-pressed={lang === 'kn'}
              >
                ಕನ್ನಡ
              </button>
            </div>

            {/* Dark / Light Theme Toggle Button (44x44 touch target on mobile) */}
            <button
              type="button"
              onClick={toggleTheme}
              className="w-11 h-11 sm:w-10 sm:h-10 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-[#2a2fff] dark:hover:text-[#6d75ff] hover:border-[#2a2fff]/40 transition-all cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff]/50"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              <motion.div
                key={theme}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Icon
                  name={isDark ? 'light_mode' : 'dark_mode'}
                  className={`text-[20px] ${isDark ? 'text-amber-400' : 'text-slate-700'}`}
                />
              </motion.div>
            </button>

            {/* Book Demo Button (Header on Tablet & Desktop; also prominently inside mobile menu) */}
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center justify-center btn-primary px-4 sm:px-5 py-2.5 rounded-full text-[13px] md:text-[14px] font-bold tracking-wide shadow-sm whitespace-nowrap"
            >
              {t('nav.bookDemo', 'Book Demo')}
            </a>

            {/* Mobile Menu Hamburger (44x44 touch target) */}
            <button
              ref={menuButtonRef}
              type="button"
              className="w-11 h-11 sm:w-10 sm:h-10 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:text-[#2a2fff] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff] lg:hidden transition-colors cursor-pointer"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-haspopup="true"
            >
              <Icon name="menu" className="text-[24px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-60 bg-slate-900/45 backdrop-blur-xs lg:hidden"
            onClick={closeMenuAndRestoreFocus}
          >
            <motion.div
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={lang === 'kn' ? 'ಮೊಬೈಲ್ ನ್ಯಾವಿಗೇಷನ್ ಮೆನು' : 'Mobile navigation menu'}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
              className="absolute top-0 right-0 bottom-0 w-[86%] max-w-[340px] bg-white dark:bg-[#111827] border-l border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 flex flex-col justify-between overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800 mb-5">
                  <div className="inline-flex items-center p-1 bg-white rounded-lg">
                    <BrandLogo heightClass="h-8" />
                  </div>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    className="w-11 h-11 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:text-[#2a2fff] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff]"
                    onClick={closeMenuAndRestoreFocus}
                    aria-label="Close menu"
                  >
                    <Icon name="close" className="text-[22px]" />
                  </button>
                </div>

                {/* Mobile Language & Theme Controls */}
                <div className="flex items-center justify-between gap-2 p-3 mb-5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/70 dark:border-slate-700/70">
                  <span className="text-[12px] font-bold text-slate-600 dark:text-slate-300">
                    {lang === 'kn' ? 'ಭಾಷೆ / ಥೀಮ್' : 'Language & Theme'}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleLang}
                      className="min-h-[40px] px-3 py-1.5 rounded-xl bg-[#2a2fff] text-white text-[12px] font-bold shadow-2xs cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff] focus-visible:ring-offset-2"
                    >
                      {lang === 'en' ? 'ಕನ್ನಡ' : 'English'}
                    </button>
                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="w-11 h-10 rounded-xl bg-white dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff]"
                      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                    >
                      <Icon name={isDark ? 'light_mode' : 'dark_mode'} className={`text-[18px] ${isDark ? 'text-amber-400' : ''}`} />
                    </button>
                  </div>
                </div>

                <nav aria-label="Mobile menu links" className="flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="min-h-[44px] px-3.5 py-2.5 rounded-xl font-[Plus_Jakarta_Sans] text-[15px] font-semibold text-slate-700 dark:text-slate-200 hover:text-[#2a2fff] dark:hover:text-[#6d75ff] hover:bg-pastel-blue/60 dark:hover:bg-slate-800 transition-colors flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff]"
                    >
                      <span>{link.label}</span>
                      <Icon name="chevron_right" className="text-[18px] text-slate-400" />
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100 dark:border-slate-800">
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="btn-primary flex items-center justify-center w-full min-h-[48px] text-center py-3 px-4 rounded-xl text-[15px] font-bold shadow-md shadow-[#2a2fff]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2a2fff] focus-visible:ring-offset-2"
                >
                  {t('nav.bookDemo', 'Book Demo')}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
