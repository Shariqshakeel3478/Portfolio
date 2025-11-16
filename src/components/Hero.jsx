import React from 'react';

export default function Hero() {
    const scrollToNext = () => {
        window.scrollTo({
            top: window.innerHeight,
            behavior: 'smooth'
        });
    };

    return (
        <div className="min-h-screen  text-white overflow-hidden relative">
            {/* Animated Background */}
            <div className="absolute inset-0">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-40 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-10 w-full flex justify-between items-center p-6 max-w-7xl mx-auto">
                <div className="logo text-2xl font-bold">
                    <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                        Shariq
                    </span>
                </div>

                <ul className='hidden md:flex space-x-12 text-lg font-medium'>
                    {['Introduction', 'About', 'Projects', 'Contact'].map((item) => (
                        <li key={item} className='relative group'>
                            <span className='cursor-pointer hover:text-cyan-300 transition-colors duration-300'>
                                {item}
                            </span>
                            <div className='absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300'></div>
                        </li>
                    ))}
                </ul>

                <div className="socials flex space-x-6 text-xl">
                    {['github', 'linkedin', 'envelope'].map((icon) => (
                        <i
                            key={icon}
                            className={`fa-brands fa-${icon} hover:text-cyan-400 transition-all duration-300 cursor-pointer hover:scale-125`}
                        ></i>
                    ))}
                </div>
            </nav>

            {/* Main Content */}
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between w-full max-w-7xl mx-auto px-6 py-12 lg:py-24">
                {/* Left Content */}
                <div className="hero-left lg:w-1/2 mb-16 lg:mb-0">
                    {/* Badge */}
                    <div className="inline-flex items-center bg-slate-800/50 backdrop-blur-sm rounded-full px-4 py-2 mb-8 border border-slate-700">
                        <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                        <span className="text-sm text-cyan-300">Available for new projects</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                        <span className="block">Hello, I'm</span>
                        <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
                            Shariq Shakeel
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                        Full Stack Developer &
                        <span className="text-cyan-300 font-semibold"> MERN Specialist</span>
                    </p>

                    {/* Description */}
                    <p className="text-lg text-gray-400 mb-12 max-w-2xl leading-relaxed">
                        I craft digital experiences that blend beautiful design with
                        cutting-edge technology. Let's build something amazing together.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                        <button className="group relative bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-cyan-500/25 overflow-hidden">
                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                            <span className="flex items-center">
                                Get In Touch
                                <i className="fa-solid fa-arrow-right ml-3 group-hover:translate-x-1 transition-transform duration-300"></i>
                            </span>
                        </button>

                        <button className="group border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-slate-900 font-semibold py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 flex items-center">
                            <i className="fa-solid fa-file-arrow-down mr-3 group-hover:animate-bounce"></i>
                            Download CV
                        </button>
                    </div>

                    {/* Tech Stack */}
                    <div className="mt-16">
                        <p className="text-gray-400 mb-4">Tech I work with:</p>
                        <div className="flex flex-wrap gap-3">
                            {['React', 'Node.js', 'MongoDB', 'Express', 'JavaScript', 'TypeScript'].map((tech) => (
                                <span
                                    key={tech}
                                    className="bg-slate-800/50 backdrop-blur-sm px-4 py-2 rounded-lg text-cyan-300 border border-slate-700 hover:border-cyan-400 transition-colors duration-300"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Content - Image */}
                <div className="hero-right lg:w-1/2 flex justify-center">
                    <div className="relative">
                        {/* Main Image Container */}
                        <div className="relative z-10 bg-gradient-to-br from-cyan-400/20 to-blue-500/20 rounded-3xl p-2 backdrop-blur-sm border border-cyan-400/30 shadow-2xl">
                            <img
                                src="https://www.opstechsolution.com/assets/images/about/web-design.png"
                                alt="Shariq Shakeel - Developer"
                                className="w-full max-w-lg rounded-2xl transform hover:scale-105 transition-transform duration-700"
                            />
                        </div>

                        {/* Floating Elements */}
                        <div className="absolute -top-6 -right-6 w-12 h-12 bg-cyan-400 rounded-full animate-float"></div>
                        <div className="absolute -bottom-8 -left-8 w-16 h-16 bg-purple-500 rounded-full animate-float animation-delay-2000"></div>
                        <div className="absolute top-1/2 -right-12 w-8 h-8 bg-yellow-400 rounded-full animate-float animation-delay-4000"></div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="fixed bottom-8 right-8 z-20">
                <button
                    onClick={scrollToNext}
                    className="group bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center"
                    aria-label="Scroll down"
                >
                    <i className="fa-solid fa-chevron-down text-lg group-hover:animate-bounce"></i>
                </button>
            </div>

            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
        </div>
    );
}