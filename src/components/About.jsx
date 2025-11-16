import React from 'react'

export default function About() {
    const skills = [
        { name: "React", level: 90 },
        { name: "Node.js", level: 85 },
        { name: "MongoDB", level: 80 },
        { name: "Express", level: 85 },
        { name: "JavaScript", level: 95 },
        { name: "TypeScript", level: 75 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Git", level: 85 }
    ];

    return (
        <div className="text-white">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
                <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-40 left-20 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
            </div>

            {/* Background Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>

            <section className="min-h-screen py-20 relative z-10">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            About <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">Me</span>
                        </h2>
                        <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                            Passionate developer with expertise in modern web technologies
                        </p>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h3 className="text-2xl font-bold mb-6 text-cyan-300">My Journey</h3>
                            <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                                Hello! I'm Shariq Shakeel, a passionate MERN Stack Developer with over 2 years of experience
                                creating digital solutions that make a difference. I love turning complex problems into
                                simple, beautiful designs.
                            </p>
                            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                                When I'm not coding, you'll find me exploring new technologies, contributing to open-source
                                projects, or sharing my knowledge with the developer community.
                            </p>

                            <div className="grid grid-cols-2 gap-6 mb-8">
                                <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                                    <div className="text-3xl font-bold text-cyan-400 mb-2">10+</div>
                                    <div className="text-gray-300">Projects Completed</div>
                                </div>
                                <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                                    <div className="text-3xl font-bold text-cyan-400 mb-2">2+</div>
                                    <div className="text-gray-300">Years Experience</div>
                                </div>
                                <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                                    <div className="text-3xl font-bold text-cyan-400 mb-2">5+</div>
                                    <div className="text-gray-300">Happy Clients</div>
                                </div>
                                <div className="bg-slate-800/50 backdrop-blur-sm p-6 rounded-xl border border-slate-700 hover:border-cyan-400/50 transition-all duration-300">
                                    <div className="text-3xl font-bold text-cyan-400 mb-2">100%</div>
                                    <div className="text-gray-300">Satisfaction</div>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-2xl font-bold mb-6 text-cyan-300">My Skills</h3>
                            <div className="space-y-4">
                                {skills.map((skill, index) => (
                                    <div key={skill.name} className="group">
                                        <div className="flex justify-between mb-2">
                                            <span className="text-gray-300 font-medium">{skill.name}</span>
                                            <span className="text-cyan-400">{skill.level}%</span>
                                        </div>
                                        <div className="w-full bg-slate-700 rounded-full h-3">
                                            <div
                                                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-3 rounded-full transition-all duration-1000 ease-out group-hover:shadow-lg group-hover:shadow-cyan-500/25"
                                                style={{ width: `${skill.level}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Tech Stack Tags */}
                            <div className="mt-8">
                                <h4 className="text-lg font-semibold text-cyan-300 mb-4">Tech Stack</h4>
                                <div className="flex flex-wrap gap-3">
                                    {['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JavaScript', 'TypeScript', 'Tailwind CSS', 'Git', 'REST APIs', 'Socket.io'].map((tech) => (
                                        <span
                                            key={tech}
                                            className="bg-slate-800/50 backdrop-blur-sm px-4 py-2 rounded-lg text-cyan-300 border border-slate-700 hover:border-cyan-400 transition-all duration-300 hover:scale-105"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}