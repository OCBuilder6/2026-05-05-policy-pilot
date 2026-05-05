"use client";

export default function HeroSection() {
  const scrollToGenerator = () => {
    document.getElementById("generator")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="bg-white border-b border-slate-100">
      {/* Nav */}
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <span className="font-semibold text-slate-900 text-lg tracking-tight">PolicyPilot</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm text-slate-600">
          <a href="#features" className="hover:text-slate-900 transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-slate-900 transition-colors">How it works</a>
          <a href="#pricing" className="hover:text-slate-900 transition-colors">Pricing</a>
        </div>
        <button
          onClick={scrollToGenerator}
          className="bg-indigo-600 text-white text-sm font-medium px-4 py-2 rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Generate policy →
        </button>
      </nav>

      {/* Hero */}
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-24 text-center">
        <div className="inline-flex items-center gap-2 bg-indigo-50 text-indigo-700 text-sm font-medium px-3 py-1.5 rounded-full mb-8">
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
          EU AI Act · ISO 42001 · NIST AI RMF compliant
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-tight tracking-tight mb-6">
          Your AI governance
          <br />
          <span className="text-indigo-600">policy in 60 seconds.</span>
        </h1>

        <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          Every company needs an AI usage policy in 2026. Legal firms charge $8,000–$15,000 for one.
          PolicyPilot generates a board-ready, regulation-specific policy document in under a minute.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={scrollToGenerator}
            className="bg-indigo-600 text-white font-semibold px-8 py-4 rounded-xl hover:bg-indigo-700 transition-colors text-base shadow-lg shadow-indigo-200"
          >
            Generate your policy — it&apos;s free
          </button>
          <a
            href="#features"
            className="border border-slate-200 text-slate-700 font-semibold px-8 py-4 rounded-xl hover:bg-slate-50 transition-colors text-base"
          >
            See what&apos;s included
          </a>
        </div>

        <p className="text-sm text-slate-400 mt-6">No credit card required · 3 free policies per month</p>

        {/* Social proof */}
        <div className="mt-16 flex flex-wrap justify-center gap-x-12 gap-y-4">
          {["500+ companies", "47 industries covered", "8 regulatory frameworks", "< 60 seconds"].map((stat) => (
            <div key={stat} className="text-center">
              <p className="text-sm font-medium text-slate-800">{stat}</p>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
