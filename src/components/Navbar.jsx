import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles, Phone, Mail, Globe, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks, schoolInfo } from '../data/navigation';
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({});
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
    setMobileExpanded({});
  };

  // Close mobile menu and dropdowns on route or hash change
  useEffect(() => {
    closeMobileMenu();
  }, [location.pathname, location.hash]);

  const toggleMobileSubmenu = (name) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  return (
    <>
      {/* Screen-Fixed Top Bar + Navbar Container */}
      <div className="fixed top-0 left-0 right-0 z-[60] w-full">
        {/* Top Header Contact Bar */}
        <div className="bg-bsa-primary text-white text-xs h-[29px] px-4 border-b border-white/10 hidden lg:flex items-center">
          <div className="max-w-7xl w-full mx-auto px-0 sm:px-2 lg:px-4 flex justify-between items-center gap-4">
            <div className="flex items-center gap-4 xl:gap-6">
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <Phone className="w-3.5 h-3.5 text-bsa-accent shrink-0" />
                <a href={`tel:${schoolInfo.phones[0]}`} className="hover:text-bsa-accent transition-colors font-medium">
                  {schoolInfo.phones[0]}
                </a>
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <Mail className="w-3.5 h-3.5 text-bsa-accent shrink-0" />
                <a href={`mailto:${schoolInfo.emails[0]}`} className="hover:text-bsa-accent transition-colors font-medium">
                  {schoolInfo.emails[0]}
                </a>
              </span>
              <span className="flex items-center gap-1.5 whitespace-nowrap">
                <Globe className="w-3.5 h-3.5 text-bsa-accent shrink-0" />
                <a href={schoolInfo.website} target="_blank" rel="noopener noreferrer" className="hover:text-bsa-accent transition-colors font-medium">
                  excellentacademyschool.in
                </a>
              </span>
            </div>
            <span className="text-gray-200 truncate">
              {schoolInfo.address}
            </span>
          </div>
        </div>

        {/* Main Screen-Fixed Navbar */}
        <header
          className={`w-full h-[57px] sm:h-[65px] lg:h-[69px] flex items-center transition-all duration-300 ${isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-bsa-card border-b border-bsa-primary/15'
            : 'bg-white/95 backdrop-blur-sm border-b border-bsa-primary/10 shadow-xs'
            }`}
        >
          <div className="w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-2">

            {/* Logo Brand */}
            <Link to="/" onClick={closeMobileMenu} className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
              <div className="relative w-11 h-11 sm:w-13 sm:h-13 lg:w-14 lg:h-14 overflow-hidden flex items-center justify-center transition-transform group-hover:scale-105 shrink-0">
                <img
                  src={logo}
                  alt="EXCELLENT ACADEMY Official Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-sm sm:text-base xl:text-lg font-extrabold text-bsa-primary tracking-tight font-heading whitespace-nowrap">
                  EXCELLENT ACADEMY
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold text-bsa-secondary uppercase tracking-widest whitespace-nowrap">
                  Education With Ethics
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1.5">
              {navLinks.map((link) => {
                const hasDropdown = link.dropdown && link.dropdown.length > 0;
                const isDropdownOpen = activeDropdown === link.name;

                if (hasDropdown) {
                  return (
                    <div
                      key={link.name}
                      className="relative group"
                      onMouseEnter={() => setActiveDropdown(link.name)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <NavLink
                        to={link.path}
                        className={({ isActive }) =>
                          `px-1.5 xl:px-2.5 py-2 rounded-lg text-xs xl:text-sm font-bold whitespace-nowrap transition-all flex items-center gap-1 ${isActive || isDropdownOpen
                            ? 'text-bsa-primary bg-bsa-accent/20'
                            : 'text-bsa-darktext hover:text-bsa-primary hover:bg-bsa-bg-neutral'
                          }`
                        }
                      >
                        <span>{link.name}</span>
                        <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180 text-bsa-primary' : 'text-gray-500'}`} />
                      </NavLink>

                      {/* Dropdown Menu Box */}
                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                            transition={{ duration: 0.2 }}
                            className="absolute left-0 top-full pt-2 w-56 z-50"
                          >
                            <div className="bg-white rounded-2xl p-2 shadow-2xl border border-bsa-primary/10 flex flex-col gap-1">
                              {link.dropdown.map((subItem) => (
                                <Link
                                  key={subItem.name}
                                  to={subItem.path}
                                  onClick={() => setActiveDropdown(null)}
                                  className="px-4 py-2.5 rounded-xl text-xs md:text-sm font-bold text-bsa-darktext hover:bg-bsa-primary hover:text-white transition-colors flex items-center justify-between"
                                >
                                  <span>{subItem.name}</span>
                                  <span className="text-xs text-bsa-accent font-bold">→</span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <NavLink
                    key={link.path}
                    to={link.path}
                    className={({ isActive }) =>
                      `px-1.5 xl:px-2.5 py-2 rounded-lg text-xs xl:text-sm font-bold whitespace-nowrap transition-all relative ${isActive
                        ? 'text-bsa-primary bg-bsa-accent/20'
                        : 'text-bsa-darktext hover:text-bsa-primary hover:bg-bsa-bg-neutral'
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.name}</span>
                        {isActive && (
                          <motion.div
                            layoutId="activeTabIndicator"
                            className="absolute bottom-0 left-2 right-2 h-0.5 bg-bsa-accent rounded-full"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </nav>

            {/* Right Action CTA */}
            <div className="hidden lg:flex items-center gap-3 shrink-0">
              <Link
                to="/admissions#admission-form"
                className="inline-flex items-center justify-center px-4 py-2 text-sm gap-2 font-bold rounded-xl bg-bsa-green hover:bg-bsa-green/90 text-white shadow-md hover:shadow-lg border-2 border-bsa-green transition-all whitespace-nowrap"
              >
                <span>Student Login</span>
                <Sparkles className="w-4 h-4 shrink-0" />
              </Link>
            </div>

            {/* Mobile & Tablet Hamburger + Login Controls */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <Link
                to="/admissions#admission-form"
                onClick={closeMobileMenu}
                className="bg-bsa-accent hover:bg-bsa-accent/90 text-bsa-primary font-extrabold px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm transition-colors"
              >
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                <span className="sm:hidden">Login</span>
                <span className="hidden sm:inline">Student Login</span>
              </Link>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                className="p-2.5 rounded-xl bg-bsa-bg-neutral text-bsa-primary hover:bg-bsa-accent/30 transition-colors border border-bsa-primary/10"
                aria-label="Toggle navigation menu"
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </header>
      </div>

      {/* Spacer matching fixed navbar height so page content starts cleanly below */}
      <div className="h-[57px] sm:h-[65px] lg:h-[98px] w-full shrink-0" aria-hidden="true" />

      {/* Mobile Drawer Backdrop + Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMobileMenu}
              className="lg:hidden fixed inset-0 top-[57px] sm:top-[65px] z-[55] bg-black/40 backdrop-blur-[2px]"
              aria-hidden="true"
            />

            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="lg:hidden fixed top-[57px] sm:top-[65px] left-0 right-0 z-[58] bg-bsa-primary text-white border-b-4 border-bsa-accent shadow-2xl overflow-y-auto overscroll-contain max-h-[calc(100dvh-57px)] sm:max-h-[calc(100dvh-65px)]"
            >
              <div className="max-w-7xl mx-auto px-5 sm:px-6 py-5 flex flex-col gap-3.5">
                <div className="flex flex-col gap-0.5 pb-3 border-b border-white/15">
                  <span className="text-[11px] text-bsa-accent uppercase font-bold tracking-wider">Navigation Menu</span>
                  <span className="text-base font-extrabold text-white">EXCELLENT ACADEMY</span>
                </div>

                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => {
                    const hasDropdown = link.dropdown && link.dropdown.length > 0;
                    const isExpanded = Boolean(mobileExpanded[link.name]);

                    if (hasDropdown) {
                      return (
                        <div key={link.name} className="flex flex-col rounded-xl bg-white/10 border border-white/15">
                          <button
                            type="button"
                            onClick={() => toggleMobileSubmenu(link.name)}
                            aria-expanded={isExpanded}
                            className="w-full px-4 py-3 text-base font-bold text-white flex items-center justify-between text-left"
                          >
                            <span>{link.name}</span>
                            <ChevronDown className={`w-5 h-5 shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-bsa-accent' : ''}`} />
                          </button>

                          {isExpanded && (
                            <div className="bg-bsa-navy-dark/90 p-2 flex flex-col gap-1 border-t border-white/15 rounded-b-xl">
                              {link.dropdown.map((sub) => (
                                <Link
                                  key={sub.path}
                                  to={sub.path}
                                  onClick={closeMobileMenu}
                                  className="px-4 py-2.5 rounded-lg text-sm font-semibold text-gray-100 hover:bg-bsa-accent hover:text-bsa-primary active:bg-bsa-accent active:text-bsa-primary transition-colors flex items-center justify-between"
                                >
                                  <span>{sub.name}</span>
                                  <span className="text-xs text-bsa-accent">→</span>
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }

                    return (
                      <NavLink
                        key={link.path}
                        to={link.path}
                        onClick={closeMobileMenu}
                        className={({ isActive }) =>
                          `px-4 py-3 rounded-xl text-base font-bold transition-all flex items-center justify-between ${isActive
                            ? 'bg-bsa-accent text-bsa-primary'
                            : 'text-gray-100 hover:bg-white/10'
                          }`
                        }
                      >
                        <span>{link.name}</span>
                        <span className="text-xs opacity-60">→</span>
                      </NavLink>
                    );
                  })}
                </div>

                <div className="pt-3 border-t border-white/15 flex flex-col gap-3">
                  <Link
                    to="/admissions#admission-form"
                    onClick={closeMobileMenu}
                    className="w-full inline-flex items-center justify-center px-5 py-3 text-base gap-2 font-extrabold rounded-xl bg-bsa-accent text-bsa-primary hover:bg-bsa-accent/90 shadow-md transition-all"
                  >
                    <span>Student Login</span>
                    <Sparkles className="w-5 h-5 shrink-0" />
                  </Link>

                  <div className="bg-white/10 p-3.5 rounded-xl flex flex-col gap-2 text-xs text-gray-200">
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-bsa-accent shrink-0" />
                      <a href={`tel:${schoolInfo.phones[0]}`} className="hover:text-bsa-accent">{schoolInfo.phones[0]}</a>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-bsa-accent shrink-0" />
                      <a href={`mailto:${schoolInfo.emails[0]}`} className="hover:text-bsa-accent">{schoolInfo.emails[0]}</a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
