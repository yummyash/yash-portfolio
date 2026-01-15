'use client'

import { useState } from 'react'
import emailjs from '@emailjs/browser'
import { FiSend, FiCheck, FiAlertCircle } from 'react-icons/fi'

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [isSent, setIsSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          from_name: formData.name,
          from_email: formData.email,
          subject: formData.subject,
          message: formData.message,
          to_email: 'yashpatil2028@gmail.com',
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      )
      
      setIsSent(true)
      setFormData({ name: '', email: '', subject: '', message: '' })
      setTimeout(() => setIsSent(false), 5000)
    } catch {
      setError('Failed to send. Please email directly at yashpatil2028@gmail.com')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="section-padding">
        <h2 className="text-4xl font-bold text-center mb-12">Get In Touch</h2>
        <div className="max-w-2xl mx-auto">
          <div className="bg-white p-8 rounded-xl shadow-lg">
            {isSent ? (
              <div className="text-center py-12">
                <FiCheck className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
                <p>I'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block mb-2">Name *</label>
                    <input type="text" required value={formData.name} 
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full p-3 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block mb-2">Email *</label>
                    <input type="email" required value={formData.email} 
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full p-3 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block mb-2">Subject *</label>
                    <input type="text" required value={formData.subject} 
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full p-3 border rounded-lg" />
                  </div>
                  <div>
                    <label className="block mb-2">Message *</label>
                    <textarea rows={5} required value={formData.message} 
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full p-3 border rounded-lg" />
                  </div>
                  <button type="submit" disabled={isLoading} 
                    className="w-full btn-primary py-3 flex items-center justify-center gap-2">
                    <FiSend /> {isLoading ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
                {error && <p className="text-red-500 mt-4 flex items-center gap-2"><FiAlertCircle /> {error}</p>}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}