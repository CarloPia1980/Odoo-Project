import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ShoppingCart,
  Search,
  Menu,
  X,
  ChevronRight,
} from "lucide-react";

export default function Header({ cartCount = 3 }) {
  const [isSearchOpen, setSearchOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const anyOverlayOpen = isSearchOpen || isMenuOpen;

  useEffect(() => {
    if (anyOverlayOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollY}px`;
      return () => {
        const y = document.body.style.top;
        document.body.style.position = "";
        document.body.style.top = "";
        window.scrollTo(0, parseInt(y || "0") * -1);
      };
    }
  }, [anyOverlayOpen]);

  return (
    <>
      <header
        className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-200 pt-2 pb-2 font-oswald"
      >
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Link to="/" className="shrink-0" aria-label="UGR home">
              <img
                src="../src/assets/ugrlogo.svg"
                alt="UGR"
                width={80}
                height={32}
                className="h-8 w-auto"
              />
            </Link>
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-[#4AC742] text-sm font-medium">Home</Link>
              <Link to="/category" className="text-gray-700 hover:text-[#4AC742] text-sm font-medium">Categories</Link>
              <Link to="/available-parts" className="text-gray-700 hover:text-[#4AC742] text-sm font-medium">Available Parts</Link>
              <Link to="/order-overview" className="text-gray-700 hover:text-[#4AC742] text-sm font-medium">Order Overview</Link>
              <Link to="/about" className="text-gray-700 hover:text-[#4AC742] text-sm font-medium">About</Link>
              <Link to="/contact" className="text-gray-700 hover:text-[#4AC742] text-sm font-medium">Contact</Link>
              <Link to="/login" className="text-gray-700 hover:text-[#4AC742] text-sm font-medium">Log in</Link>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <input
                type="text"
                placeholder="Search auto parts..."
                className="p-2 border border-gray-300 rounded-md w-64 text-sm focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
              />
            </div>
            <Link
              to="/order-overview"
              aria-label={`Cart${cartCount ? ` with ${cartCount} items` : ""}`}
              className="relative p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
            >
              <ShoppingCart className="w-6 h-6 text-gray-700" />
              {cartCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full"
                  aria-live="polite"
                >
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              type="button"
              aria-label="Search"
              onClick={() => setSearchOpen(true)}
              className="md:hidden p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
            >
              <Search className="w-6 h-6 text-gray-700" />
            </button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setMenuOpen(true)}
              className="md:hidden p-2 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </header>

      {isSearchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
      <MenuDrawer open={isMenuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}

function SearchOverlay({ onClose }) {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search"
      className="fixed inset-0 z-50 bg-black bg-opacity-50"
    >
      <div className="fixed inset-x-0 top-0 pt-4 bg-white rounded-b-lg shadow-lg">
        <div className="px-4 py-2">
          <div className="flex items-center gap-2 bg-gray-100 rounded-md p-2">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              ref={inputRef}
              type="search"
              placeholder="Search parts, brands, or vehicles"
              className="w-full bg-transparent text-sm focus:outline-none"
            />
            <button
              onClick={onClose}
              className="p-1 rounded-full hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
              aria-label="Close"
            >
              <X className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function MenuDrawer({ open, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && open && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 ${open ? "block" : "hidden"}`}
      aria-hidden={!open}
    >
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose}></div>
      <aside
        className="fixed top-0 right-0 h-full w-64 bg-white shadow-lg transform transition-transform duration-300 ease-in-out"
        style={{ transform: open ? "translateX(0)" : "translateX(100%)" }}
      >
        <div className="p-4 flex justify-between items-center border-b">
          <span className="text-sm font-semibold">Menu</span>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-[#4AC742]"
          >
            <X className="w-6 h-6 text-gray-700" />
          </button>
        </div>
        <nav className="p-4">
          <MenuItem to="/">Home</MenuItem>
          <MenuItem to="/category">Categories</MenuItem>
          <MenuItem to="/available-parts">Available Parts</MenuItem>
          <MenuItem to="/order-overview">Order Overview</MenuItem>
          <MenuItem to="/about">About</MenuItem>
          <MenuItem to="/contact">Contact</MenuItem>
          <MenuItem to="/login">Log in</MenuItem>
        </nav>
      </aside>
    </div>
  );
}

function MenuItem({ to, children }) {
  return (
    <Link
      to={to}
      className="block py-2 px-4 text-sm text-gray-700 hover:bg-[#4AC742] hover:text-white rounded font-oswald"
      onClick={(e) => {
        e.stopPropagation();
        onClose(); // Close drawer on click
      }}
    >
      {children}
    </Link>
  );
}