// components/Header.jsx
import { useState, useEffect, useRef } from 'react';
import Home from '../Home/Home';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);
  const dropdownRef = useRef(null);


  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenSubmenu(null);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);


  // Sticky header effect
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation data
  const routes = [
    { title: 'Home', href: '/Home' },
    {
      title: 'Advance Trading',
      href: '/advance-trading',
      submenu: [
        { title: 'AI Trading', href: '/AITrading' },
        { title: 'Geo-political Effect on Stock Market', href: '/GeopoliticalMain' },
        { title: 'Technical Analysis', href: '/TechnicalAnalysisMain' },
        { title: 'Options Trading', href: '/options' },
        { title: 'Indicator Creation', href: '/IndicatorCreationMain' },
        { title: 'Fundamental Analysis', href: '/FundamentalAnalysisMain' }
      ]
    },
    { title: 'About Us', href: '/options' },
    { title: 'Contact Us', href: '/Contactus' },

  ];

  // Desktop menu component
  const DesktopMenuItem = ({ item, index }) => {
    const hasSubmenu = item.submenu && item.submenu.length > 0;
    
    return (
      <li 
        className="relative group"
        onMouseEnter={() => hasSubmenu && setOpenSubmenu(index)}
        onMouseLeave={() => hasSubmenu && setOpenSubmenu(null)}
      >
        <div className="flex items-center">
          <Link
            to={item.href}
            className="flex items-center py-2 px-4 text-gray-700 hover:text-blue-600 transition-colors duration-200 font-medium"
          >
            {item.title}
            {hasSubmenu && (
              <svg className="ml-1 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            )}
          </Link>
        </div>
        
        {hasSubmenu && (
          <div 
            className={`absolute left-0 top-full bg-white shadow-lg rounded-lg py-2 min-w-[250px] z-50 transition-all duration-300 transform ${
              openSubmenu === index ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
            }`}
          >
            {item.submenu.map((subItem, subIndex) => (
              <Link
                key={subIndex}
                to={subItem.href}
                className="block px-6 py-3 text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200 whitespace-nowrap"
              >
                {subItem.title}
              </Link>
            ))}
          </div>
        )}
      </li>
    );
  };

  const MobileMenuItem = ({ item, level = 0 }) => {
    const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);
    const hasSubmenu = item.submenu && item.submenu.length > 0;

    return (
      <li className={`border-b border-gray-100 ${level > 0 ? 'pl-6' : ''}`}>
        <div className="flex items-center justify-between py-4">
          <Link
            to={item.href}
            className="flex-1 text-gray-800 hover:text-blue-600 font-medium"
            onClick={() => !hasSubmenu && setIsMobileMenuOpen(false)}
          >
            {item.title}
          </Link>
          {hasSubmenu && (
            <button
              onClick={() => setIsSubmenuOpen(!isSubmenuOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <svg
                className={`w-4 h-4 transform transition-transform ${isSubmenuOpen ? 'rotate-180' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}
        </div>
        {hasSubmenu && isSubmenuOpen && (
          <ul className="bg-gray-50 rounded-lg mb-2">
            {item.submenu.map((subItem, subIndex) => (
              <MobileMenuItem key={subIndex} item={subItem} level={level + 1} />
            ))}
          </ul>
        )}
      </li>
    );
  };


  return (
    <>
      {/* Main Header */}
      <header className="main-header header-style-one header-7">
        {/* Header Lower */}
        <div className="header-lower ">
          <div className="main-box ">
            <div className="nav-outer ">
              {/* Logo */}
              <div className="logo-box">
                <div className="logo w-[70px]">
                  <a href="index.html">
                    <img src="assets/images/logo/marketverse.png" alt="finclix" />
                  </a>
                </div>
              </div>

              {/* Main Navigation */}
              <nav className=" nav main-menu">
                <ul className="navigation flex space-x-1 ">
                  {routes.map((item, index) => (
                    <DesktopMenuItem  key={index} item={item} />
                  ))}
                </ul>
              </nav>

              {/* Right Side Actions */}
              <div className="outer-box ">
                {/* Appointment Button */}
                <a
                  href="page-contact.html"
                  className="theme-btn btn-style-one">
                  <span>Book Appointment</span>
                  <div className="icon">
                    <svg width="21" height="14" viewBox="0 0 21 14" fill="currentColor">
                      <href/>
                    </svg>
                  </div>
                </a>

                {/* Mobile Menu Toggler */}
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="mobile-nav-toggler lg:hidden p-2 hover:bg-gray-100 rounded-full"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Sticky Header */}
        <div className={`sticky-header fixed top-0 left-0 right-0 bg-white shadow-lg z-50 transition-transform duration-300 ${isSticky ? 'translate-y-0' : '-translate-y-full'}`}>
          <div className="auto-container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="inner-container flex items-center justify-between py-3">
              {/* Logo */}
              <div className="logo">
                <a href="index.html">
                  <img src="/images/black-logo.png" alt="finclix" className="h-6" />
                </a>
              </div>

              {/* Navigation */}
              <div className="nav-outer flex items-center">
                <nav className="main-menu hidden lg:block">
                  <ul className="navigation flex space-x-4">
                    {routes.map((item, index) => (
                      <DesktopMenuItem  key={index} item={item} />
                    ))}
                  </ul>
                </nav>

                {/* Mobile Navigation Toggler */}
                <button
                  onClick={() => setIsMobileMenuOpen(true)}
                  className="mobile-nav-toggler lg:hidden p-2 hover:bg-gray-100 rounded-full ml-4"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <div className={`mobile-menu fixed inset-0 z-50 transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div
          className="menu-backdrop fixed inset-0 bg-black bg-opacity-50"
          onClick={() => setIsMobileMenuOpen(false)}
        ></div>

        <div className={`menu-box fixed right-0 top-0 h-full w-80 bg-white transform transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="upper-box flex items-center justify-between p-4 border-b">
            <div className="nav-logo">
              <a href="index.html">
                <img src="/images/white-logo.png" alt="finclix" className="h-6" />
              </a>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="close-btn p-2 hover:bg-gray-100 rounded-full"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="p-4 overflow-y-auto h-full">
            <ul className="navigation">
              {routes.map((item, index) => (
                <MobileMenuItem   key={index} item={item} />
              ))}
            </ul>

            <div className="contact-list-one mt-8 space-y-4">
              <div className="contact-info-box">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <div className="title text-sm text-gray-500">Call Now</div>
                    <a href="tel:+92880098670" className="text-gray-800 hover:text-blue-600">+92 (8800) - 98670</a>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <div>
                    <div className="title text-sm text-gray-500">Send Email</div>
                    <a href="mailto:info@example.com" className="text-gray-800 hover:text-blue-600">info@example.com</a>
                  </div>
                </div>
              </div>

              <div className="contact-info-box">
                <div className="flex items-center space-x-3">
                  <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <div className="title text-sm text-gray-500">Working Hours</div>
                    <div className="text-gray-800">Mon - Sat 8:00 - 6:30, Sunday - CLOSED</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="social-links flex space-x-4 mt-6">
              {['twitter', 'facebook', 'pinterest', 'instagram'].map((platform) => (
                <a key={platform} href="#" className="p-2 bg-gray-100 rounded-full hover:bg-blue-600 hover:text-white transition-colors">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Search Popup */}
      <div className={`search-popup fixed inset-0 z-50 transition-opacity duration-300 ${isSearchOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
        <div
          className="search-back-drop fixed inset-0 bg-black bg-opacity-50"
          onClick={() => setIsSearchOpen(false)}
        ></div>

        <div className="search-inner fixed top-0 left-0 right-0 bg-white p-4 transform transition-transform duration-300">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Search</h3>
              <button
                onClick={() => setIsSearchOpen(false)}
                className="close-search p-2 hover:bg-gray-100 rounded-full"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form className="form-group relative">
              <input
                type="search"
                placeholder="Search..."
                className="w-full p-4 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                required
              />
              <button type="submit" className="absolute right-3 top-1/2 transform -translate-y-1/2 p-2">
                <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;