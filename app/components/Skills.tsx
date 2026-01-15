'use client'

import { motion } from 'framer-motion'

export default function Skills() {
  const skills = [
    { name: 'Java', level: 90 },
    { name: 'Python', level: 85 },
    { name: 'SQL', level: 80 },
    { name: 'HTML/CSS', level: 80 },
    { name: 'MySQL', level: 85 },
    { name: 'MongoDB', level: 75 },
    { name: 'Git', level: 80 },
    { name: 'Django', level: 70 },
  ]

  return (
    <section id="skills" className="py-20 bg-gray-50">
      <div className="section-padding">
        <h2 className="text-4xl font-bold text-center mb-12">Skills & Expertise</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-6">Programming Languages</h3>
            {skills.slice(0, 4).map((skill) => (
              <div key={skill.name} className="mb-4">
                <div className="flex justify-between mb-1">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    className="h-full bg-blue-600 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div>
            <h3 className="text-xl font-bold mb-6">Tools & Technologies</h3>
            {skills.slice(4).map((skill) => (
              <div key={skill.name} className="mb-4">
                <div className="flex justify-between mb-1">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    className="h-full bg-purple-600 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}