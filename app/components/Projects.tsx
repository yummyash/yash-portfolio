import { FiExternalLink, FiGithub } from 'react-icons/fi'

export default function Projects() {
  const projects = [
    {
      title: 'Civic Issues Reporting Portal',
      description: 'Community portal for reporting and tracking civic issues with MySQL and MongoDB backend.',
      tech: ['MySQL', 'MongoDB', 'Django'],
      links: { live: '#', github: 'https://github.com/yummyash/civic-issue-reporting-portal' }
    },
    {
      title: 'Canfezz App - Anonymous Chatting',
      description: 'Real-time chat app with secure authentication and end-to-end encryption.',
      tech: ['WebSocket', 'Encryption', 'Node.js'],
      links: { live: '#', github: 'https://github.com/yummyash/canfezz-chat-app' }
    },
    {
      title: 'News App - Real-Time Updates',
      description: 'Mobile app delivering personalized news with API integration and push notifications.',
      tech: ['React Native', 'API', 'Firebase'],
      links: { live: '#', github: '#' }
    }
  ]

  return (
    <section id="projects" className="py-20">
      <div className="section-padding">
        <h2 className="text-4xl font-bold text-center mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold mb-3">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t) => (
                  <span key={t} className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex gap-4">
                <a href={project.links.live} className="btn-primary flex items-center gap-2">
                  <FiExternalLink /> Live Demo
                </a>
                <a href={project.links.github} className="border border-gray-300 px-4 py-2 rounded-lg flex items-center gap-2">
                  <FiGithub /> Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}