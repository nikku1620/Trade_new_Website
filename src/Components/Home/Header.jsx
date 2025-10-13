// components/Header.jsx
import { useState, useEffect } from 'react';
import Home from '../Home/Home';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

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
  { title: 'Options', href: '/options' },
    { title: 'Intra Day', href: '/IntraDay' },
      { title: 'Equity', href: '/options' },
      { title: 'About Us', href: '/options' },
        { title: 'Contact Us', href: '/Contactus' },
 
];

  // Recursive component for nested menus
  const MenuItem = ({ item, level = 0 }) => {
    const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);

    return (
      <li className={`relative ${level === 0 ? 'group' : ''}`}>
        <div className="flex items-center">
         <Link
  to={item.href} 
  className="flex-1 py-2 px-3 hover:text-blue-600 transition-colors duration-200"
>
  {item.title}
</Link>
          {item.submenu && (
            <button 
              onClick={() => setIsSubmenuOpen(!isSubmenuOpen)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}
        </div>
       
      </li>
    );
  };

  // Mobile menu item component
  const MobileMenuItem = ({ item, level = 0 }) => {
    const [isSubmenuOpen, setIsSubmenuOpen] = useState(false);

    return (
      <li className={`border-b ${level > 0 ? 'pl-4' : ''}`}>
        <div className="flex items-center justify-between py-3">
       <Link 
  to={item.href} 
  className="flex-1 text-gray-800 hover:text-blue-600"
>
  {item.title}
</Link>
          {item.submenu && (
            <button 
              onClick={() => setIsSubmenuOpen(!isSubmenuOpen)}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <svg className={`w-4 h-4 transform transition-transform ${isSubmenuOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          )}
        </div>
        {item.submenu && isSubmenuOpen && (
          <ul className="bg-gray-50 rounded-md mt-1">
            {item.submenu.map((subItem, index) => (
              <MobileMenuItem key={index} item={subItem} level={level + 1} />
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
                    <img src="assets/images/logo/marketverse.png" alt="finclix"  />
                  </a>
                </div>
              </div>

              {/* Main Navigation */}
              <nav className=" nav main-menu">
                <ul className="navigation flex space-x-1 ">
                  {routes.map((item, index) => (
                    <MenuItem key={index} item={item} />
                  ))}
                </ul>
              </nav>

              {/* Right Side Actions */}
              <div className="outer-box ">
                {/* Search Button */}
                <button 
                  onClick={() => setIsSearchOpen(true)}
                  className="ui-btn search-btn "
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>

                {/* Appointment Button */}
                <a 
                  href="page-contact.html" 
                  className="theme-btn btn-style-one">
                  <span>Book Appointment</span>
                  <div className="icon">
                    <svg width="21" height="14" viewBox="0 0 21 14" fill="currentColor">
                      <path d="M13.2354 0.65918C12.5726 0.880082 12.5274 0.895284 12.5244 0.896484V0.898438C12.5247 0.89923 12.525 0.900235 12.5254 0.901367C12.5262 0.90369 12.528 0.906438 12.5293 0.910156C12.5319 0.917882 12.5353 0.928976 12.54 0.942383C12.5495 0.969439 12.5632 1.00832 12.5811 1.05664C12.6167 1.15312 12.6691 1.28979 12.7383 1.45703C12.8767 1.79155 13.0846 2.25237 13.3613 2.75977C13.9049 3.75621 14.759 5.0148 15.9541 5.81152C16.152 5.94347 16.3539 6.06407 16.5547 6.17871H0V7.67871H16.5547C16.3539 7.79335 16.152 7.91395 15.9541 8.0459C14.759 8.84262 13.9049 10.1012 13.3613 11.0977C13.0846 11.6051 12.8767 12.0659 12.7383 12.4004C12.6691 12.5676 12.6167 12.7043 12.5811 12.8008C12.5632 12.8491 12.5495 12.888 12.54 12.915C12.5353 12.9284 12.5319 12.9395 12.5293 12.9473C12.528 12.951 12.5262 12.9537 12.5254 12.9561C12.525 12.9572 12.5247 12.9582 12.5244 12.959V12.9609C12.5274 12.9621 12.5726 12.9773 13.2354 13.1982C13.9343 13.4312 13.9471 13.4353 13.9473 13.4355C13.9475 13.4348 13.9476 13.4334 13.9482 13.4316C13.9497 13.4275 13.9527 13.4208 13.9561 13.4111C13.9629 13.3916 13.9735 13.3604 13.9883 13.3203C14.0179 13.24 14.0638 13.1215 14.125 12.9736C14.2478 12.6768 14.432 12.2659 14.6777 11.8154C15.1791 10.8963 15.8915 9.89035 16.7861 9.29395C17.7484 8.65244 18.8053 8.24367 19.6338 7.99512C20.0452 7.87169 20.3941 7.79002 20.6377 7.73926C20.7594 7.71391 20.855 7.69645 20.918 7.68555C20.9492 7.68014 20.9726 7.67614 20.9873 7.67383C20.9946 7.67268 21 7.67231 21.0029 7.67188L21.0049 7.6709L20.9521 6.92871L21.0049 6.18652L21.0029 6.18555C21 6.18511 20.9946 6.18474 20.9873 6.18359C20.9726 6.18128 20.9492 6.17728 20.918 6.17188C20.855 6.16097 20.7594 6.14352 20.6377 6.11816C20.3941 6.0674 20.0452 5.98573 19.6338 5.8623C18.8053 5.61375 17.7484 5.20498 16.7861 4.56348C15.8915 3.96707 15.1791 2.96111 14.6777 2.04199C14.432 1.59155 14.2478 1.18058 14.125 0.883789C14.0638 0.73595 14.0179 0.617398 13.9883 0.537109C13.9735 0.496987 13.9629 0.465833 13.9561 0.446289C13.9527 0.436659 13.9497 0.429922 13.9482 0.425781C13.9476 0.423985 13.9475 0.422593 13.9473 0.421875C13.9471 0.422084 13.9343 0.426207 13.2354 0.65918Z" />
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
                      <MenuItem key={index} item={item} />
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
                <MobileMenuItem key={index} item={item} />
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
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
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