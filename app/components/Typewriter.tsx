'use client'

import { useState, useEffect } from 'react'

interface TypewriterProps {
  texts: string[]
}

export default function Typewriter({ texts }: TypewriterProps) {
  const [currentText, setCurrentText] = useState('')
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => {
      const fullText = texts[currentIndex]
      
      if (!isDeleting) {
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1500)
        } else {
          setCurrentText(fullText.substring(0, currentText.length + 1))
        }
      } else {
        if (currentText === '') {
          setIsDeleting(false)
          setCurrentIndex((prev) => (prev + 1) % texts.length)
        } else {
          setCurrentText(currentText.substring(0, currentText.length - 1))
        }
      }
    }, isDeleting ? 50 : 100)

    return () => clearTimeout(timeout)
  }, [currentText, currentIndex, isDeleting, texts])

  return (
    <div className="text-2xl md:text-3xl text-gray-700 font-medium">
      {currentText}
      <span className="animate-pulse">|</span>
    </div>
  )
}