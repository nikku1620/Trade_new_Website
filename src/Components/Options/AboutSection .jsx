import React from 'react';

const AboutSection = () => {
    return (
        <section className="about-section fix section-padding">
            <div className="auto-container">
                <div className="row g-4">
                    {/* Left Column - Images */}
                    <div class="col-lg-6">
                        <div className="image-column-3">
                            <div className="inner-column">

                                {/* First Image */}
                                <div
                                    className="image1 overlay-anim fadeInUp"
                                    style={{ animationDelay: '0.3s' }}
                                >
                                    <img
                                        src="/assets/images/home-3/about/about-01.jpg"
                                        alt="About"

                                    />
                                </div>

                                {/* Floating Info */}
                                <div className="info float-bob-x">
                                    <img
                                        src="/assets/images/home-3/about/about-info.png"
                                        alt="Info"

                                    />
                                </div>

                                {/* Second Image */}
                                <div
                                    className="image2 fadeInUp"
                                    style={{ animationDelay: '0.5s' }}
                                >
                                    <img
                                        src="/assets/images/home-3/about/about-02.jpg"
                                        alt="About"

                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="col-lg-6">
                        {/* Right Column - Content */}
                        <div className="about-content-3">

                            {/* Section Title */}
                            <div className="sec-title mb-0">
                                <h2 className="wow fadeInUp" data-wow-delay=".2s">   The Journey Behind Our Business Success</h2>
                            </div>

                            {/* Description */}
                            <p className="about-text wow fadeInUp" data-wow-delay=".4s">
                                Consultez is the go-to hub for early adopters and innovation enthusiasts, offering cutting-edge technology
                            </p>

                            {/* About Blocks */}
                            <div className="space-y-6">

                                {/* Block 1 */}
                                <div
                                    className="about-block fadeInUp"
                                    style={{ animationDelay: '0.6s' }}
                                >
                                    <div className="inner-box">
                                        <div className="icon">
                                            <i className="flaticon-finance-creativity-1-1"></i>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">
                                                Creative Solutions
                                            </h4>
                                            <p className="text">
                                                In today's competitive business landscape, the need for efficient IT solutions has been more critical.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Block 2 */}
                                <div
                                    className="about-block fadeInUp"
                                    style={{ animationDelay: '0.8s' }}
                                >
                                    <div className="inner-box">
                                        <div className="icon">
                                            <i className="flaticon-finance-edit-tools-1"></i>
                                        </div>
                                        <div className="content">
                                            <h4 className="title">
                                                Actionable Solutions
                                            </h4>
                                            <p className="text">
                                                Innovation is the key to staying ahead in a changing world. We harness cutting-edge technology
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Progress Bar */}
                            <div
                                className="skill-feature fadeInUp"
                                style={{ animationDelay: '1s' }}
                            >
                                <h3 className="box-title">
                                    Business Success
                                </h3>
                                <div className="progress">
                                    <div
                                        className="progress-bar"
                                        style={{ width: '88%' }}
                                    >
                                        <div className="progress-value">
                                            <span className="counter-number2">88</span>%
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Bottom Info */}
                            <div className="info mt-50 fadeInUp">

                                {/* Button */}
                                <a
                                    href="/page-contact"
                                    className="theme-btn btn-style-one fadeInUp"
                                    style={{ animationDelay: '0.5s' }}
                                >
                                    <span>Lets Talk With Us</span>
                                    <span className="icon">
                                        <i className="flaticon-finance-arrow-right-svgrepo-com1-2"></i>
                                    </span>
                                </a>

                        
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;