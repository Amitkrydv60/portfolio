function Navbar() {
  return (
    <nav className="fixed w-full top-0 z-50 bg-black/70 backdrop-blur-md text-white px-10 py-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold">Amit Yadav</h1>

      <ul className="flex gap-8 text-sm">
        <li><a href="#home" className="hover:text-purple-400">Home</a></li>
        <li><a href="#about" className="hover:text-purple-400">About</a></li>
        <li><a href="#skills" className="hover:text-purple-400">Skills</a></li>
        <li><a href="#projects" className="hover:text-purple-400">Projects</a></li>
        <li><a href="#contact" className="hover:text-purple-400">Contact</a></li>
      </ul>
    </nav>
  );
}
export default Navbar;
