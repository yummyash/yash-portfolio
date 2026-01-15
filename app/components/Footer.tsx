export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="section-padding text-center">
        <p className="text-2xl font-bold mb-4">Yash Patil</p>
        <p className="text-gray-400 mb-8">Software Engineering Student & Developer</p>
        <div className="flex justify-center gap-6 mb-8">
          <a href="tel:+918605371030" className="text-gray-400 hover:text-white">+91 86053 71030</a>
          <a href="mailto:yashpatil2028@gmail.com" className="text-gray-400 hover:text-white">yashpatil2028@gmail.com</a>
        </div>
        <p className="text-gray-500">© {new Date().getFullYear()} Yash Patil. All rights reserved.</p>
      </div>
    </footer>
  )
}