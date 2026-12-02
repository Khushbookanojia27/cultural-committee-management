import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import collegeLogo from "../assets/college-logo.png";

const navigationLinks = [
  { to: "/", label: "Home", className: "text-[#F5B800] hover:text-white" },
  { to: "/events", label: "Events", className: "text-white hover:text-[#F5B800]" },
  { to: "/gallery", label: "Gallery", className: "text-white hover:text-[#F5B800]" },
  { to: "/feedback", label: "Feedback", className: "text-white hover:text-[#F5B800]" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#10162E] shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <Link to="/" onClick={closeMenu} className="flex min-w-0 items-center gap-3 sm:gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#F5B800] bg-white sm:h-16 sm:w-16">
            <img
              src={collegeLogo}
              alt="Cultural Committee Logo"
              className="h-full w-full object-contain p-1"
            />
          </div>
          <span className="truncate text-base font-bold text-white sm:text-2xl">
            Cultural Committee
          </span>
        </Link>

        <div className="hidden items-center gap-6 xl:gap-10 lg:flex">
          {navigationLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`${link.className} whitespace-nowrap font-semibold transition duration-300`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex xl:gap-4">
          <Link
            to="/login"
            className="rounded-lg border-2 border-[#F5B800] px-4 py-3 font-semibold text-[#F5B800] transition duration-300 hover:bg-[#F5B800] hover:text-[#10162E] xl:px-6"
          >
            Login
          </Link>
          <Link
            to="/register"
            className="rounded-lg bg-[#F44336] px-4 py-3 font-semibold text-white shadow-md transition duration-300 hover:bg-[#D9362E] xl:px-6"
          >
            Register
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/20 text-white transition hover:bg-white/10 lg:hidden"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {menuOpen && (
        <div id="mobile-navigation" className="border-t border-white/10 px-4 pb-4 pt-2 lg:hidden sm:px-6">
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navigationLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                className={`${link.className} rounded-lg px-3 py-3 font-semibold transition`}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-3 border-t border-white/10 pt-3">
              <Link
                to="/login"
                onClick={closeMenu}
                className="rounded-lg border-2 border-[#F5B800] px-4 py-3 text-center font-semibold text-[#F5B800] transition hover:bg-[#F5B800] hover:text-[#10162E]"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={closeMenu}
                className="rounded-lg bg-[#F44336] px-4 py-3 text-center font-semibold text-white shadow-md transition hover:bg-[#D9362E]"
              >
                Register
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
