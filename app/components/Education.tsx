export default function Education() {
  const education = [
    {
      degree: 'Bachelor of Technology, Information Technology',
      institution: 'FCRIT Vashi, Mumbai University',
      period: '2022 - 2026',
      score: 'CGPA: 7.79'
    },
    {
      degree: 'HSC (12th Grade)',
      institution: 'Sarvajanik Vidyamandir Junior College, Pen',
      period: '2021 - 2022',
      score: 'Percentage: 77.5%'
    },
    {
      degree: 'SSC (10th Grade)',
      institution: 'Late M.S Tandel School, Panvel',
      period: '2020',
      score: 'Percentage: 84.6%'
    }
  ]

  return (
    <section id="education" className="py-20">
      <div className="section-padding">
        <h2 className="text-4xl font-bold text-center mb-12">Education</h2>
        <div className="space-y-8">
          {education.map((edu) => (
            <div key={edu.degree} className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="text-xl font-bold mb-2">{edu.degree}</h3>
              <p className="text-gray-700 mb-2">{edu.institution}</p>
              <div className="flex justify-between text-gray-600">
                <span>{edu.period}</span>
                <span className="font-semibold">{edu.score}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}