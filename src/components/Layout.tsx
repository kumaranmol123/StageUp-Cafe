import { Outlet, Link } from 'react-router-dom';
import { Menu as MenuIcon, X } from 'lucide-react';
import { useState } from 'react';

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#2D241E] font-sans selection:bg-[#D9772B] selection:text-white flex flex-col overflow-x-hidden">
      <nav className="border-b border-[#2D241E]/10 bg-[#FAF8F5] sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex justify-between items-center py-6 md:py-8">
          <div className="flex items-center">
            <Link to="/" className="text-2xl md:text-3xl font-black tracking-tighter uppercase italic text-[#D9772B]">
              StageUp
            </Link>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex flex-1 justify-center space-x-12">
            <Link to="/menu" className="text-sm font-medium uppercase tracking-[0.2em] opacity-80 hover:opacity-100 hover:text-[#D9772B] transition-colors">
              The Menu
            </Link>
            <Link to="/events" className="text-sm font-medium uppercase tracking-[0.2em] opacity-80 hover:opacity-100 hover:text-[#D9772B] transition-colors">
              Events
            </Link>
            <Link to="/perform" className="text-sm font-medium uppercase tracking-[0.2em] opacity-80 hover:opacity-100 hover:text-[#D9772B] transition-colors">
              Perform
            </Link>
          </div>

          <div className="hidden md:flex items-center">
            <Link to="/auth" className="px-6 py-2 border border-[#D9772B] text-[#D9772B] text-xs font-bold uppercase tracking-widest hover:bg-[#D9772B] hover:text-[#FAF8F5] transition-colors">
              Login
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-[#2D241E] hover:text-[#D9772B]">
              {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#FAF8F5] border-t border-[#2D241E]/10">
            <div className="px-4 pt-4 pb-6 space-y-4">
              <Link to="/menu" onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium uppercase tracking-[0.2em] opacity-80 hover:opacity-100 hover:text-[#D9772B]">The Menu</Link>
              <Link to="/events" onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium uppercase tracking-[0.2em] opacity-80 hover:opacity-100 hover:text-[#D9772B]">Events</Link>
              <Link to="/perform" onClick={() => setIsMenuOpen(false)} className="block text-sm font-medium uppercase tracking-[0.2em] opacity-80 hover:opacity-100 hover:text-[#D9772B]">Perform</Link>
              <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="block text-sm font-bold uppercase tracking-widest text-[#D9772B]">Login / Register</Link>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1 w-full flex flex-col">
        <Outlet />
      </main>

      <footer className="px-6 md:px-12 py-12 border-t border-[#2D241E]/10 mt-auto bg-[#F0ECE3]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col space-y-2 text-xs font-medium text-[#2D241E]/70">
            <div className="text-xl font-black tracking-tighter uppercase italic text-[#D9772B] mb-2">StageUp</div>
            <p>123 Acoustic Avenue, Melody District</p>
            <p>Coffee • Food • Music • Talent</p>
            <p className="mt-4 uppercase tracking-wider font-bold">Est. {new Date().getFullYear()}</p>
          </div>
          
          <div className="flex flex-col space-y-2 text-xs font-medium text-[#2D241E]/70">
            <p className="uppercase tracking-widest font-black text-[#2D241E] mb-2">Working Hours</p>
            <p>Mon - Thu: 08:00 AM - 10:00 PM</p>
            <p>Fri - Sun: 08:00 AM - 02:00 AM</p>
            <p>Live Shows: Fri & Sat Nights</p>
          </div>

          <div className="flex flex-col space-y-2 text-xs font-medium text-[#2D241E]/70">
            <p className="uppercase tracking-widest font-black text-[#2D241E] mb-2">Contact</p>
            <p>hello@stageupcafe.com</p>
            <p>+1 (555) 123-4567</p>
            <div className="flex space-x-4 mt-4 font-bold uppercase tracking-widest text-[10px]">
              <a href="#" className="hover:text-[#D9772B] transition-colors">Instagram</a>
              <a href="#" className="hover:text-[#D9772B] transition-colors">Spotify</a>
              <a href="#" className="hover:text-[#D9772B] transition-colors">TikTok</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
