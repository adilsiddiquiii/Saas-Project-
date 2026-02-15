import { Link } from 'react-router-dom';
import Button from '../ui/Button';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50">

      {/* Transparent container */}
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">

          {/* Logo (Left) */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-white">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor" />
                <path
                  d="M2 17L12 22L22 17M2 12L12 17L22 12"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-xl font-semibold text-white">Squid</span>
          </Link>

          {/* Right Side: Home + Login */}
          <div className="flex items-center gap-6">
            <a
              href="#home"
              className="text-gray-300 hover:text-white transition-colors"
            >
              Home
            </a>

            <Link to="/login">
              <button className="px-6 py-2.5 rounded-lg text-white font-medium bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90 transition">
                Login
              </button>
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
