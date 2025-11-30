import React from 'react'

export default function Hero() {
  return (
    <section id="home" className="pt-16 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center min-h-[calc(100vh-4rem)]">
          {/* Left Side - Text Content */}
          <div className="space-y-6">
            <div className="inline-block px-4 py-2 bg-blue-50 rounded-full">
              <span className="text-primary font-semibold">👋 Welcome to my portfolio</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Khizer Najeeb
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 font-medium">
              Full Stack Developer | Problem Solver | Tech Enthusiast
            </p>

            {/* About Text */}
            <div className="space-y-4 pt-2">
              <p className="text-lg text-gray-700 leading-relaxed">
                I'm a passionate full-stack developer with a love for creating beautiful and functional web applications. With expertise in modern web technologies, I strive to build solutions that make a difference.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge with the developer community.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#projects"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-300 font-semibold"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-4 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-900 hover:text-white transition-all duration-300 font-semibold"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Side - Circular Profile Image */}
          <div className="relative flex justify-center items-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-indigo-500 to-purple-600 rounded-full blur-2xl opacity-50"></div>
              <div className="relative rounded-full w-80 h-80 lg:w-96 lg:h-96 overflow-hidden border-8 border-white shadow-2xl ring-4 ring-blue-500/30 ring-offset-4">
                <img 
                  src="/profile.jpg" 
                  alt="Khizer Najeeb" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section - Below Name and Image */}
        <div className="mt-20" id="about">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-xl p-6 text-center shadow-lg border border-gray-200">
                <div className="text-4xl font-bold text-primary">5+</div>
                <div className="text-sm text-gray-600 mt-2">Years Exp</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 text-center shadow-lg border border-gray-200">
                <div className="text-4xl font-bold text-primary">50+</div>
                <div className="text-sm text-gray-600 mt-2">Projects</div>
              </div>
              <div className="bg-gray-50 rounded-xl p-6 text-center shadow-lg border border-gray-200">
                <div className="text-4xl font-bold text-primary">100%</div>
                <div className="text-sm text-gray-600 mt-2">Satisfied</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

