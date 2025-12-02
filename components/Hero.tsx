export default function Hero() {
  return (
    <section id="home" className="pt-24 pb-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center min-h-[calc(100vh-4rem)]">
          {/* Left Side - Text Content */}
          <div className="space-y-8 flex flex-col justify-center">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight tracking-tight">
                Hi, I'm <span className="text-primary">Khizer Najeeb</span>
              </h1>

              <p className="text-xl md:text-2xl text-slate-600 font-normal">
                Full Stack Developer
              </p>
            </div>

            {/* About Text */}
            <div className="space-y-4 pt-4">
              <p className="text-lg text-slate-700 leading-relaxed">
                I'm a passionate full-stack developer with a love for creating
                beautiful and functional web applications. With expertise in
                modern web technologies, I strive to build solutions that make a
                difference.
              </p>
              <p className="text-lg text-slate-700 leading-relaxed">
                When I'm not coding, you can find me exploring new technologies,
                contributing to open-source projects, or sharing my knowledge
                with the developer community.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-6">
              <a
                href="#projects"
                className="px-8 py-3 bg-primary text-white rounded-md hover:bg-blue-800 transition-colors duration-200 font-medium shadow-sm"
              >
                View My Work
              </a>
              <a
                href="#contact"
                className="px-8 py-3 border border-slate-300 text-slate-700 rounded-md hover:bg-slate-50 hover:border-slate-400 transition-colors duration-200 font-medium"
              >
                Contact Me
              </a>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-full max-w-md overflow-hidden rounded-lg border-2 border-slate-100 shadow-lg">
              <img
                src="/images/profile.png"
                alt="Khizer Najeeb"
                className="w-full h-auto object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
