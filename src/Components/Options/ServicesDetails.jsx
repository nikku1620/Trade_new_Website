import React, { useState } from 'react';

const ServicesDetails = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const [activeAccordion, setActiveAccordion] = useState(0);

    const faqData = [
        {
            id: 1,
            question: "1. Do you offer marketing contracts or relationships?",
            answer: "Ne summo dictas pertinacia nam. Illum cetero vocent ei vim, case regione signiferumque vim te. Ex mea quem munere lobortis. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
            delay: "0s"
        },
        {
            id: 2,
            question: "2. What kind of marketing efforts do you specialize?",
            answer: "Ne summo dictas pertinacia nam. Illum cetero vocent ei vim, case regione signiferumque vim te. Ex mea quem munere lobortis. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
            delay: "0.2s"
        },
        {
            id: 3,
            question: "3. Can I use the demos made by Ewebot?",
            answer: "Ne summo dictas pertinacia nam. Illum cetero vocent ei vim, case regione signiferumque vim te. Ex mea quem munere lobortis. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
            delay: "0.4s"
        },
        {
            id: 4,
            question: "4. What everybody ought to know about digital marketing?",
            answer: "Ne summo dictas pertinacia nam. Illum cetero vocent ei vim, case regione signiferumque vim te. Ex mea quem munere lobortis. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
            delay: "0.6s"
        }
    ];

    const toggleAccordion = (index) => {
        setActiveAccordion(activeAccordion === index ? null : index);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission here
        console.log('Form submitted:', formData);
    };

    return (
        <section className="services-details section-padding">
            <div className="auto-container">
                {/* Top Section */}
                <div className="flex flex-col lg:flex-row items-center lg:items-center">
                    <div className="w-full lg:w-1/2 mb-10 lg:mb-0">
                        <div className="sec-title mb-16">
                           
                            <h2 className="text-4xl wow fadeInUp lg:text-5xl font-bold text-gray-900 animate-fade-in-up animation-delay-200 leading-tight"  data-wow-delay=".4s">
                                Product Development <br className="hidden lg:block" /> For Butter Business
                            </h2>
                        </div>
                    </div>
                    <div className="w-full lg:w-1/2">
                        <div className="project-details__top mt-0 lg:mt-5">
                            <div className="text text-gray-600 text-lg leading-relaxed mb-16 wow fadeInUp"  data-wow-delay=".4s">
                                Rorem ipsum dolor sit ametconsectetur adipiscing elit,tempor Rorem ipsum dolor sit ametconsectetur adipiscing elit, sed do eiusmod temporRorem ipsum dolor
                            </div>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap -mx-4">
                    {/* Empty columns for spacing */}
                    <div className="w-full lg:w-1/2 px-4">
                        <div className="section-title"></div>
                    </div>
                    <div className="w-full lg:w-1/2 px-4">
                        <div className="section-title"></div>
                    </div>

                    {/* Main Image with Video Button */}
                    <div className="w-full px-4">
                        <div className="services-details__content relative my-8">
                            <img
                                src="/assets/images/inner/service-details/service-details.jpg"
                                alt="Service Details"
                                className="w-full h-auto rounded-lg"
                            />
                            <div className="btn-wrp flex items-center absolute inset-0 justify-center">
                                <a
                                    className="video-btn playbtnanim w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-left animation-delay-700 animation-duration-1500 hover:scale-110"
                                    href="https://www.youtube.com/watch?v=Lplq8RjQ0zU"
                                    data-fancybox="gallery"
                                    data-caption=""
                                >
                                    <i className="fa-sharp fa-solid fa-play text-black text-xl ml-1"></i>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="w-full lg:w-8/12 px-4">
                        <div className="services-details__content">

                            {/* Description Section */}
                            <h3 className="text-2xl font-bold text-gray-900 mb-6">Description</h3>
                            <p className="text-gray-600 leading-relaxed mb-8 wow fadeInUp"  data-wow-delay=".4s">
                                UX design refers to the term "user experience design", while UI stands for "user interface design". Both elements are crucial to a product and work closely together. But despite their professional relationship, the roles themselves are quite different, referring to very different aspects of the product development process and the design discipline.
                            </p>
                            <p className="text-gray-600 leading-relaxed mb-8 wow fadeInUp"  data-wow-delay=".4s">
                                In relation to websites and apps, UI design considers the look, feel, and interactivity of the product. It's all about making sure that the user interface of a product is as intuitive as possible, and that means carefully considering each and every visual, interactive element the user might encounter.
                            </p>

                            {/* Service Process */}
                            <div className="service-nr-list">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">Service Process</h3>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                                    {/* Process 1 */}
                                    <div className="nr-list mb-8">
                                        <h4 className="title flex items-center mb-4 text-xl font-semibold text-gray-900">
                                            <span className="text-gray-600 mr-3 text-lg font-bold">01</span> Creative Analysis
                                        </h4>
                                        <p className="text-gray-600 leading-relaxed wow fadeInUp"  data-wow-delay=".4s">
                                            Creative analysis is important. It is common for marketers to measure campaign performance at a superficial level. But to fully understand it
                                        </p>
                                    </div>

                                    {/* Process 2 */}
                                    <div className="nr-list mb-8">
                                        <h4 className="title flex items-center mb-4 text-xl font-semibold text-gray-900">
                                            <span className="text-gray-600 mr-3 text-lg font-bold">02</span> Design & Scatches
                                        </h4>
                                        <p className="text-gray-600 leading-relaxed wow fadeInUp"  data-wow-delay=".4s">
                                            A design sketch is a graphical sketched representation of a design plan. A design sketch, see example figure, is a visualization
                                        </p>
                                    </div>

                                    {/* Process 3 */}
                                    <div className="nr-list mb-8">
                                        <h4 className="title flex items-center mb-4 text-xl font-semibold text-gray-900">
                                            <span className="text-gray-600 mr-3 text-lg font-bold">03</span> Prototype & Wireframing
                                        </h4>
                                        <p className="text-gray-600 leading-relaxed wow fadeInUp"  data-wow-delay=".4s">
                                            A prototype is a barebones, relatively simple working model of an app or webpage. They are typically the next step in the product design.
                                        </p>
                                    </div>

                                    {/* Process 4 */}
                                    <div className="nr-list mb-8">
                                        <h4 className="title flex items-center mb-4 text-xl font-semibold text-gray-900">
                                            <span className="text-gray-600 mr-3 text-lg font-bold">04</span> Delivery & Deploy
                                        </h4>
                                        <p className="text-gray-600 leading-relaxed wow fadeInUp"  data-wow-delay=".4s">
                                            Continuous delivery is an extension of continuous integration since it automatically deploys all to a testing and/or production
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Service Outcome */}
                            <div className="content mt-16">
                                <div className="text">
                                    <h3 className="text-2xl font-bold text-gray-900 mb-6">Service Outcome</h3>
                                    <ul className="outcome-list mb-8 space-y-3">
                                        <li className="flex items-center text-gray-600">
                                            <i className="fal fa-check text-green-500 mr-3"></i>
                                            Excepteur sint occaecat cupidatat a deserunt mollit anim id est laborum.
                                        </li>
                                        <li className="flex items-center text-gray-600">
                                            <i className="fal fa-check text-green-500 mr-3"></i>
                                            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.
                                        </li>
                                        <li className="flex items-center text-gray-600">
                                            <i className="fal fa-check text-green-500 mr-3"></i>
                                            accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo
                                        </li>
                                        <li className="flex items-center text-gray-600">
                                            <i className="fal fa-check text-green-500 mr-3"></i>
                                            inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
                                        </li>
                                    </ul>
                                </div>

                                {/* Feature Images */}
                                <div className="feature-list my-8">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="column">
                                            <img
                                                className="w-full h-auto rounded-lg mb-6"
                                                src="/assets/images/inner/service-details/service-details-2.jpg"
                                                alt="Service details"
                                            />
                                        </div>
                                        <div className="column">
                                            <img
                                                className="w-full h-auto rounded-lg mb-6"
                                                src="/assets/images/inner/service-details/service-details-3.jpg"
                                                alt="Service details"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* FAQ Section - Fixed Version */}
                            <div className="innerpage mt-12">
                                <div className="faq-content-1">
                                    <ul className="space-y-4">
                                        {faqData.map((item, index) => (
                                            <li
                                                key={item.id}
                                                className="bg-white rounded-lg border border-gray-200 overflow-hidden"
                                            >
                                                <div
                                                    className="p-6 cursor-pointer flex justify-between items-center hover:bg-gray-50 transition-colors"
                                                    onClick={() => toggleAccordion(index)}
                                                >
                                                    <span className="text-lg font-medium text-gray-800 pr-6">
                                                        {item.question}
                                                    </span>
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-transform ${activeAccordion === index ? 'rotate-45 bg-[#0b3130] text-white' : 'bg-gray-100 text-gray-600'
                                                        }`}>
                                                        <i className="fa-solid fa-plus text-sm"></i>
                                                    </div>
                                                </div>

                                                {activeAccordion === index && (
                                                    <div className="p-6 pt-0">
                                                        <div className="text text-gray-600 leading-relaxed">
                                                            {item.answer}
                                                        </div>
                                                    </div>
                                                )}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar */}
                    <div className="w-full lg:w-4/12 px-4">
                        <div className="service-sidebar mt-8 lg:mt-0">
                            <div className="sidebar-widget service-sidebar-single">

                                {/* More Services List */}
                                <div className="sidebar-service-list mb-8">
                                    <h4 className="title text-xl font-bold text-gray-900 mb-4">More Services</h4>
                                    <ul className="space-y-2">
                                        <li>
                                            <a href="page-service-details.html" className="current flex items-center py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors group">
                                                <i className="far fa-arrow-right text-gray-400 mr-3 group-hover:text-blue-600 transition-colors"></i>
                                                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">Web Development</span>
                                            </a>
                                        </li>
                                        <li className="current">
                                            <a href="page-service-details.html" className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors group">
                                                <i className="far fa-arrow-right text-gray-400 mr-3 group-hover:text-blue-600 transition-colors"></i>
                                                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">UI/UX Design</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="page-service-details.html" className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors group">
                                                <i className="far fa-arrow-right text-gray-400 mr-3 group-hover:text-blue-600 transition-colors"></i>
                                                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">Digital Marketing</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="page-service-details.html" className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors group">
                                                <i className="far fa-arrow-right text-gray-400 mr-3 group-hover:text-blue-600 transition-colors"></i>
                                                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">Product Design</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="page-service-details.html" className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors group">
                                                <i className="far fa-arrow-right text-gray-400 mr-3 group-hover:text-blue-600 transition-colors"></i>
                                                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">Branding & Illustration</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="page-service-details.html" className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors group">
                                                <i className="far fa-arrow-right text-gray-400 mr-3 group-hover:text-blue-600 transition-colors"></i>
                                                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">Mobile Solutions</span>
                                            </a>
                                        </li>
                                        <li>
                                            <a href="page-service-details.html" className="flex items-center py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors group">
                                                <i className="far fa-arrow-right text-gray-400 mr-3 group-hover:text-blue-600 transition-colors"></i>
                                                <span className="text-gray-700 group-hover:text-blue-600 transition-colors">App Development</span>
                                            </a>
                                        </li>
                                    </ul>
                                </div>

                                {/* Contact Info */}
                                <div className="sidebar-service-list mb-8">
                                    <h4 className="title text-xl font-bold text-gray-900 mb-4">Contact With us</h4>
                                    <ul className="address space-y-3 text-gray-600">
                                        <li>New South Head Rd, Double Bay</li>
                                        <li>2028, New York</li>
                                        <li>
                                            <a href="mailto:contact@example.com" className="text-blue-600 hover:underline">
                                                contact@example.com
                                            </a>
                                        </li>
                                        <li>
                                            <a href="tel:+1300-877-503" className="text-blue-600 hover:underline">
                                                +1300 877 503
                                            </a>
                                        </li>
                                    </ul>
                                </div>

                                {/* Contact Form */}
                                <div className="sidebar-service-list">
                                    <h4 className="title text-xl font-bold text-gray-900 mb-4">More Services</h4>
                                    <form onSubmit={handleSubmit}>
                                        <div className="space-y-4">
                                            <div>
                                                <input
                                                    className="form-control w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
                                                    type="text"
                                                    placeholder="Your Name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                            <div>
                                                <input
                                                    className="form-control w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors"
                                                    type="email"
                                                    placeholder="Email Address"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                />
                                            </div>
                                            <div>
                                                <textarea
                                                    className="form-control w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-colors resize-none"
                                                    name="message"
                                                    rows="5"
                                                    placeholder="Write a Message"
                                                    value={formData.message}
                                                    onChange={handleInputChange}
                                                ></textarea>
                                                <button
                                                    className="theme-btn btn-style-one rounded-1 mt-30"
                                                    type="submit"
                                                >
                                                    Send Message Us
                                                </button>
                                            </div>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ServicesDetails;