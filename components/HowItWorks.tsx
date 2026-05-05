export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Describe your company",
      description:
        "Tell us your industry, size, and how you use AI — from customer-facing chatbots to internal automation to AI-assisted decision-making.",
    },
    {
      number: "02",
      title: "Select your frameworks",
      description:
        "Choose which regulations apply: EU AI Act, ISO 42001, NIST AI RMF, GDPR, HIPAA, SOC 2, or sector-specific requirements.",
    },
    {
      number: "03",
      title: "Get your policy",
      description:
        "In under 60 seconds, receive a full AI Governance & Acceptable Use Policy — specific to your business, use cases, and regulatory environment.",
    },
    {
      number: "04",
      title: "Export & implement",
      description:
        "Download as a formatted document, share with your legal team for final review, and deploy across your organization.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            From zero to board-ready in four steps
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            The average company spends 6–12 weeks on AI policy development.
            PolicyPilot compresses that to a single afternoon.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-6 left-full w-full h-px bg-indigo-100 z-0" style={{ width: "calc(100% - 3rem)", left: "calc(3rem + 1rem)" }} />
              )}
              <div className="relative z-10">
                <div className="text-4xl font-bold text-indigo-100 mb-3 font-mono">{step.number}</div>
                <h3 className="font-semibold text-slate-900 text-base mb-2">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-20 bg-indigo-50 rounded-2xl p-8 md:p-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">$12k</div>
              <div className="text-sm text-slate-600">Average legal fee for a custom AI policy</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">8 wks</div>
              <div className="text-sm text-slate-600">Typical time to finalize through legal</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-indigo-600 mb-1">60 sec</div>
              <div className="text-sm text-slate-600">Time to generate with PolicyPilot</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
