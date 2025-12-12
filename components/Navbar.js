export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#030014]/80 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="font-bold text-xl tracking-tighter">
          RIVA<span className="text-purple-500">.DEV</span>
        </div>
        <div className="hidden md:flex gap-6 text-sm font-medium text-gray-400">
          <a href="#" className="hover:text-white transition-colors">Home</a>
          <a href="#" className="hover:text-white transition-colors">Projects</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}