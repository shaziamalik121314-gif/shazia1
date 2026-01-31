export default function Home() {
  return (
    <main className="min-h-screen bg-[#070B18] flex items-center justify-center px-6 text-white">
      
      {/* UNIQUE ONE-LINE PREMIUM CARD */}
      <div className="relative max-w-7xl w-full">
        
        {/* glow */}
        <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 opacity-30 blur-2xl" />

        <div className="relative rounded-[2.5rem] bg-[#0B1024]/90 backdrop-blur-xl border border-white/10 px-12 py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            
            {/* Left content */}
            <div className="space-y-5">
              <h1 className="text-5xl font-extrabold tracking-tight">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Shazia Malik
                </span>
              </h1>
              <p className="text-xl text-gray-300">
                Creative Frontend Developer
              </p>
              <p className="max-w-lg text-gray-400 leading-relaxed">
                I design and build elegant, modern and user-focused web interfaces
                using Next.js, TypeScript and Tailwind CSS.
              </p>
            </div>

            {/* Right skills */}
            <div className="flex flex-wrap justify-center gap-4">
              {[
                "Next.js",
                "TypeScript",
                "React",
                "Tailwind",
                "JavaScript",
                "HTML",
                "CSS"
              ].map((skill) => (
                <span
                  key={skill}
                  className="px-6 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-gray-200 hover:bg-white/10 transition"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* bottom bar */}
          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <span className="text-sm text-gray-400">📧 shaziamalik@email.com</span>
            <span className="text-sm text-gray-500">One-Page Portfolio • 2026</span>
          </div>
        </div>
      </div>

    </main>
  );
}