'use client'

import { FiMail, FiPhone, FiLinkedin, FiGithub } from 'react-icons/fi'
import Typewriter from './Typewriter'

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="section-padding text-center">
        <p className="text-blue-600 font-medium mb-4">Hello, I'm</p>
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Yash Patil
          </span>
        </h1>
        <div className="h-12 mb-6">
          <Typewriter texts={['Software Engineering Student', 'Java Developer', 'Python Programmer', 'Web Developer']} />
        </div>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
          Dedicated Software Engineering student with expertise in Java, Python, and SQL, 
          focused on developing scalable and efficient solutions.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-600 hover:text-white">
            Contact Me
          </a>
        </div>
        <div className="flex justify-center gap-6">
          <a href="tel:+918605371030" className="text-gray-600 hover:text-blue-600">
            <FiPhone className="w-6 h-6" />
          </a>
          <a href="mailto:yashpatil2028@gmail.com" className="text-gray-600 hover:text-blue-600">
            <FiMail className="w-6 h-6" />
          </a>
          <a href="https://linkedin.com/in/yash-patil4528" target="_blank" className="text-gray-600 hover:text-blue-600">
            <FiLinkedin className="w-6 h-6" />
          </a>
          <a href="https://github.com/yummyash" target="_blank" className="text-gray-600 hover:text-blue-600">
            <FiGithub className="w-6 h-6" />
          </a>
        </div>
      </div>
    </section>
  )
}