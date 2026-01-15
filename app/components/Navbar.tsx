'use client'

import { useState, useEffect } from 'react'
import { FiMenu, FiX, FiDownload } from 'react-icons/fi'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Education', href: '#education' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/80 backdrop-blur-md shadow-lg' : 'bg-transparent'
      }`}>
        <div className="section-padding">
          <div className="flex items-center justify-between h-16">
            <a href="#home" className="text-2xl font-bold text-gradient">
              Yash Patil
            </a>

            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} className="text-gray-700 hover:text-blue-600 transition-colors">
                  {item.label}
                </a>
              ))}
              <a href="/Resume.pdf" download className="btn-primary flex items-center gap-2">
                <FiDownload className="w-4 h-4" />
                Resume
              </a>
            </div>

            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2">
              {isOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden bg-white shadow-lg">
            <div className="px-4 pt-2 pb-4 space-y-2">
              {navItems.map((item) => (
                <a key={item.label} href={item.href} className="block px-4 py-3 hover:bg-gray-100">
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
      <div className="h-16" />
    </>
  )
}