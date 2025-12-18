export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur shadow z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="font-bold text-purple-700 text-lg">
          Siva Balaji
        </h1>

        <div className="space-x-6 text-sm font-medium">
          <a href="#projects" className="hover:text-purple-600 transition">
            Projects
          </a>
          <a href="#skills" className="hover:text-purple-600 transition">
            Skills
          </a>
          <a href="#contact" className="hover:text-purple-600 transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  )
}
