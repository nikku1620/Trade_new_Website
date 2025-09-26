// components/Header.jsx
import { useState, useEffect } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen);
  };

  const navigationData = {
    home: {
      title: "Home",
      items: [
        { label: "Home page 01", href: "index.html" },
        { label: "Home page 02", href: "index-2.html" },
        { label: "Home page 03", href: "index-3.html" },
        { label: "Home page 04", href: "index-4.html" },
        { label: "Home page 05", href: "index-5.html" },
        { label: "Home page 06", href: "index-6.html" },
        { label: "Home page 07", href: "index-7.html" },
        {
          label: "Single Styles",
          items: [
            { label: "Single Styles One", href: "index-1-single.html" },
            { label: "Single Styles Two", href: "index-2-single.html" },
            { label: "Single Styles Three", href: "index-3-single.html" },
            { label: "Single Styles Four", href: "index-4-single.html" },
            { label: "Single Styles Five", href: "index-5-single.html" },
            { label: "Single Styles Six", href: "index-6-single.html" },
            { label: "Single Styles Seven", href: "index-7-single.html" }
          ]
        },
        {
          label: "Dark Styles",
          items: [
            { label: "Dark Styles One", href: "index-1-dark.html" },
            { label: "Dark Styles Two", href: "index-2-dark.html" },
            { label: "Dark Styles Three", href: "index-3-dark.html" },
            { label: "Dark Styles Four", href: "index-4-dark.html" },
            { label: "Dark Styles Five", href: "index-5-dark.html" },
            { label: "Dark Styles Six", href: "index-6-dark.html" },
            { label: "Dark Styles Seven", href: "index-7-dark.html" }
          ]
        },
        { label: "RTL Style", href: "index-1-rtl.html" }
      ]
    },
    pages: {
      title: "Pages",
      items: [
        { label: "About", href: "page-about.html" },
        {
          label: "Projects",
          items: [
            { label: "Our Projects", href: "page-projects.html" },
            { label: "Project Details", href: "page-project-details.html" }
          ]
        },
        {
          label: "Team",
          items: [
            { label: "Our Team", href: "page-team.html" },
            { label: "Team Details", href: "page-team-details.html" }
          ]
        },
        { label: "Testimonial", href: "page-testimonial.html" },
        { label: "Pricing", href: "page-pricing.html" },
        { label: "FAQ", href: "page-faq.html" },
        { label: "Page 404", href: "page-404.html" }
      ]
    },
    services: {
      title: "Services",
      items: [
        { label: "Our Services", href: "page-services.html" },
        { label: "Service Details", href: "page-service-details.html" }
      ]
    },
    shop: {
      title: "Shop",
      items: [
        { label: "Products", href: "shop-products.html" },
        { label: "Products with Sidebar", href: "shop-products-sidebar.html" },
        { label: "Product Details", href: "shop-product-details.html" },
        { label: "Cart", href: "shop-cart.html" },
        { label: "Checkout", href: "shop-checkout.html" }
      ]
    },
    news: {
      title: "News",
      items: [
        { label: "News Grid", href: "news-grid.html" },
        { label: "News Details", href: "news-details.html" }
      ]
    },
    contact: {
      title: "Contact",
      href: "page-contact.html"
    }
  };

  const ArrowIcon = () => (
    <svg width="21" height="14" viewBox="0 0 21 14" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13.2354 0.65918C12.5726 0.880082 12.5274 0.895284 12.5244 0.896484V0.898438C12.5247 0.89923 12.525 0.900235 12.5254 0.901367C12.5262 0.90369 12.528 0.906438 12.5293 0.910156C12.5319 0.917882 12.5353 0.928976 12.54 0.942383C12.5495 0.969439 12.5632 1.00832 12.5811 1.05664C12.6167 1.15312 12.6691 1.28979 12.7383 1.45703C12.8767 1.79155 13.0846 2.25237 13.3613 2.75977C13.9049 3.75621 14.759 5.0148 15.9541 5.81152C16.152 5.94347 16.3539 6.06407 16.5547 6.17871H0V7.67871H16.5547C16.3539 7.79335 16.152 7.91395 15.9541 8.0459C14.759 8.84262 13.9049 10.1012 13.3613 11.0977C13.0846 11.6051 12.8767 12.0659 12.7383 12.4004C12.6691 12.5676 12.6167 12.7043 12.5811 12.8008C12.5632 12.8491 12.5495 12.888 12.54 12.915C12.5353 12.9284 12.5319 12.9395 12.5293 12.9473C12.528 12.951 12.5262 12.9537 12.5254 12.9561C12.525 12.9572 12.5247 12.9582 12.5244 12.959V12.9609C12.5274 12.9621 12.5726 12.9773 13.2354 13.1982C13.9343 13.4312 13.9471 13.4353 13.9473 13.4355C13.9475 13.4348 13.9476 13.4334 13.9482 13.4316C13.9497 13.4275 13.9527 13.4208 13.9561 13.4111C13.9629 13.3916 13.9735 13.3604 13.9883 13.3203C14.0179 13.24 14.0638 13.1215 14.125 12.9736C14.2478 12.6768 14.432 12.2659 14.6777 11.8154C15.1791 10.8963 15.8915 9.89035 16.7861 9.29395C17.7484 8.65244 18.8053 8.24367 19.6338 7.99512C20.0452 7.87169 20.3941 7.79002 20.6377 7.73926C20.7594 7.71391 20.855 7.69645 20.918 7.68555C20.9492 7.68014 20.9726 7.67614 20.9873 7.67383C20.9946 7.67268 21 7.67231 21.0029 7.67188L21.0049 7.6709L20.9521 6.92871L21.0049 6.18652L21.0029 6.18555C21 6.18511 20.9946 6.18474 20.9873 6.18359C20.9726 6.18128 20.9492 6.17728 20.918 6.17188C20.855 6.16097 20.7594 6.14352 20.6377 6.11816C20.3941 6.0674 20.0452 5.98573 19.6338 5.8623C18.8053 5.61375 17.7484 5.20498 16.7861 4.56348C15.8915 3.96707 15.1791 2.96111 14.6777 2.04199C14.432 1.59155 14.2478 1.18058 14.125 0.883789C14.0638 0.73595 14.0179 0.617398 13.9883 0.537109C13.9735 0.496987 13.9629 0.465833 13.9561 0.446289C13.9527 0.436659 13.9497 0.429922 13.9482 0.425781C13.9476 0.423985 13.9475 0.422593 13.9473 0.421875C13.9471 0.422084 13.9343 0.426207 13.2354 0.65918Z" fill="currentColor"/>
    </svg>
  );

  const NavigationItem = ({ itemKey, itemData }) => {
    const [isHovered, setIsHovered] = useState(false);

    if (itemData.href) {
      return (
        <li>
          <a 
            href={itemData.href}
            className="text-gray-800 hover:text-blue-600 transition-colors duration-200 px-4 py-2 block"
          >
            {itemData.title}
          </a>
        </li>
      );
    }

    return (
      <li 
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <a href="#" className="text-gray-800 hover:text-blue-600 transition-colors duration-200 px-4 py-2 flex items-center">
          {itemData.title}
          <svg className="ml-1 w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </a>
        
        {isHovered && (
          <ul className="absolute left-0 top-full bg-white shadow-lg rounded-md py-2 min-w-48 z-50">
            {itemData.items.map((subItem, subIndex) => (
              <li key={subIndex} className="relative group">
                {subItem.items ? (
                  <>
                    <a href="#" className="text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200 px-4 py-2 flex items-center justify-between">
                      {subItem.label}
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </a>
                    <ul className="absolute left-full top-0 bg-white shadow-lg rounded-md py-2 min-w-48 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      {subItem.items.map((nestedItem, nestedIndex) => (
                        <li key={nestedIndex}>
                          <a href={nestedItem.href} className="text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200 px-4 py-2 block">
                            {nestedItem.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <a href={subItem.href} className="text-gray-700 hover:text-blue-600 hover:bg-gray-50 transition-colors duration-200 px-4 py-2 block">
                    {subItem.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        )}
      </li>
    );
  };

  return (
    <>
      {/* Main Header */}
      <header className="main-header relative">
        {/* Header Lower */}
        <div className="header-lower bg-white border-b border-gray-200">
          <div className="main-box max-w-7xl mx-auto px-4">
            <div className="nav-outer flex items-center justify-between py-4">
              {/* Logo */}
              <div className="logo-box">
                <div className="logo">
                  <a href="index.html">
                    <img src="/images/logo/logo.png" alt="finclix" className="h-8" />
                  </a>
                </div>
              </div>

              {/* Desktop Navigation */}
              <nav className="nav main-menu hidden lg:block">
                <ul className="navigation flex space-x-1">
                  {Object.entries(navigationData).map(([key, data]) => (
                    <NavigationItem key={key} itemKey={key} itemData={data} />
                  ))}
                </ul>
              </nav>

              {/* Right Side Actions */}
              <div className="outer-box flex items-center space-x-4">
                {/* Search Button */}
                <button 
                  onClick={toggleSearch}
                  className="ui-btn search-btn p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                >
                  <i className="icon fas fa-search"></i>
                </button>

                {/* Appointment Button */}
                <a 
                  href="page-contact.html" 
                  className="theme-btn btn-style-one bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
                >
                  <span>Book Appointment</span>
                  <div className="icon">
                    <ArrowIcon />
                  </div>
                </a>

                {/* Mobile Menu Toggler */}
                <button 
                  onClick={toggleMobileMenu}
                  className="mobile-nav-toggler lg:hidden p-2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                >
                  <span className="icon">☰</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu lg:hidden fixed inset-0 z-50 transition-transform duration-300 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          {/* Backdrop */}
          <div 
            className="menu-backdrop fixed inset-0 bg-black bg-opacity-50"
            onClick={toggleMobileMenu}
          ></div>
          
          {/* Menu Content */}
          <nav className="menu-box fixed right-0 top-0 h-full w-80 bg-white shadow-xl transform transition-transform duration-300">
            <div className="upper-box p-6 border-b border-gray-200 flex justify-between items-center">
              <div className="nav-logo">
                <a href="index.html">
                  <img src="/images/white-logo.png" alt="finclix" className="h-8" />
                </a>
              </div>
              <button 
                onClick={toggleMobileMenu}
                className="close-btn text-gray-600 hover:text-blue-600 transition-colors duration-200"
              >
                <i className="icon fas fa-times text-xl"></i>
              </button>
            </div>

            <div className="p-6 overflow-y-auto h-full">
              <ul className="navigation space-y-2">
                {Object.entries(navigationData).map(([key, data]) => (
                  <li key={key} className="border-b border-gray-100 last:border-b-0">
                    {data.href ? (
                      <a 
                        href={data.href}
                        className="text-gray-800 hover:text-blue-600 transition-colors duration-200 py-3 block"
                        onClick={toggleMobileMenu}
                      >
                        {data.title}
                      </a>
                    ) : (
                      <details className="group">
                        <summary className="text-gray-800 hover:text-blue-600 transition-colors duration-200 py-3 flex items-center justify-between cursor-pointer list-none">
                          {data.title}
                          <svg className="w-4 h-4 transform group-open:rotate-180 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </summary>
                        <ul className="pl-4 mt-2 space-y-2">
                          {data.items.map((subItem, subIndex) => (
                            <li key={subIndex}>
                              {subItem.items ? (
                                <details className="group">
                                  <summary className="text-gray-700 hover:text-blue-600 transition-colors duration-200 py-2 flex items-center justify-between cursor-pointer list-none">
                                    {subItem.label}
                                    <svg className="w-3 h-3 transform group-open:rotate-90 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                  </summary>
                                  <ul className="pl-4 mt-2 space-y-2">
                                    {subItem.items.map((nestedItem, nestedIndex) => (
                                      <li key={nestedIndex}>
                                        <a 
                                          href={nestedItem.href}
                                          className="text-gray-600 hover:text-blue-600 transition-colors duration-200 py-2 block"
                                          onClick={toggleMobileMenu}
                                        >
                                          {nestedItem.label}
                                        </a>
                                      </li>
                                    ))}
                                  </ul>
                                </details>
                              ) : (
                                <a 
                                  href={subItem.href}
                                  className="text-gray-700 hover:text-blue-600 transition-colors duration-200 py-2 block"
                                  onClick={toggleMobileMenu}
                                >
                                  {subItem.label}
                                </a>
                              )}
                            </li>
                          ))}
                        </ul>
                      </details>
                    )}
                  </li>
                ))}
              </ul>

              {/* Contact Info */}
              <ul className="contact-list-one mt-8 space-y-6">
                <li>
                  <div className="contact-info-box flex items-center space-x-3">
                    <i className="icon fas fa-phone text-blue-600"></i>
                    <div>
                      <span className="title block text-sm text-gray-500">Call Now</span>
                      <a href="tel:+92880098670" className="text-gray-800 hover:text-blue-600 transition-colors duration-200">+92 (8800) - 98670</a>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="contact-info-box flex items-center space-x-3">
                    <i className="icon fas fa-envelope text-blue-600"></i>
                    <div>
                      <span className="title block text-sm text-gray-500">Send Email</span>
                      <a href="mailto:info@example.com" className="text-gray-800 hover:text-blue-600 transition-colors duration-200">info@example.com</a>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="contact-info-box flex items-center space-x-3">
                    <i className="icon fas fa-clock text-blue-600"></i>
                    <div>
                      <span className="title block text-sm text-gray-500">Working Hours</span>
                      <span className="text-gray-800">Mon - Sat 8:00 - 6:30, Sunday - CLOSED</span>
                    </div>
                  </div>
                </li>
              </ul>

              {/* Social Links */}
              <ul className="social-links flex space-x-4 mt-8">
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200"><i className="fab fa-twitter"></i></a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200"><i className="fab fa-facebook-f"></i></a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200"><i className="fab fa-pinterest"></i></a></li>
                <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors duration-200"><i className="fab fa-instagram"></i></a></li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Search Popup */}
        <div className={`search-popup fixed inset-0 z-50 transition-opacity duration-300 ${isSearchOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
          <span 
            className="search-back-drop fixed inset-0 bg-black bg-opacity-50"
            onClick={toggleSearch}
          ></span>
          
          <div className="search-inner fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
            <button 
              onClick={toggleSearch}
              className="close-search absolute top-4 right-4 text-gray-600 hover:text-blue-600 transition-colors duration-200"
            >
              <span className="fas fa-times"></span>
            </button>
            
            <form className="form-group">
              <div className="relative">
                <input 
                  type="search" 
                  placeholder="Search..." 
                  required 
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
                />
                <button 
                  type="submit" 
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-600 hover:text-blue-600 transition-colors duration-200"
                >
                  <i className="fas fa-search"></i>
                </button>
              </div>
            </form>
          </div>
        </div>
      </header>

      {/* Sticky Header */}
      <div className={`sticky-header fixed top-0 left-0 right-0 bg-white shadow-md z-40 transition-transform duration-300 ${isSticky ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="auto-container max-w-7xl mx-auto px-4">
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
                <ul className="navigation flex space-x-6">
                  {Object.entries(navigationData).map(([key, data]) => (
                    <li key={key}>
                      <a 
                        href={data.href || '#'}
                        className="text-gray-800 hover:text-blue-600 transition-colors duration-200 text-sm font-medium"
                      >
                        {data.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Mobile Navigation Toggler */}
              <button 
                onClick={toggleMobileMenu}
                className="mobile-nav-toggler lg:hidden ml-4 text-gray-600 hover:text-blue-600 transition-colors duration-200"
              >
                <span className="icon">☰</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;