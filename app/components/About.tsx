export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="section-padding">
        <h2 className="text-4xl font-bold text-center mb-12">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">My Journey</h3>
            <p className="text-gray-600 mb-4">
              I'm a passionate Software Engineering student currently pursuing my Bachelor's in 
              Information Technology at FCRIT Vashi, Mumbai University.
            </p>
            <p className="text-gray-600">
              My expertise spans across Java, Python, SQL, and web development technologies. 
              I'm experienced in Agile methodologies and have hands-on experience with tools 
              like Git, MySQL, MongoDB, and Django.
            </p>
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-6">What I Do</h3>
            <div className="space-y-4">
              <div className="p-4 bg-white rounded-lg shadow">
                <h4 className="font-semibold">Web Development</h4>
                <p className="text-gray-600 text-sm">HTML, CSS, Django, Responsive Design</p>
              </div>
              <div className="p-4 bg-white rounded-lg shadow">
                <h4 className="font-semibold">Programming</h4>
                <p className="text-gray-600 text-sm">Java, Python, Data Structures & Algorithms</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}