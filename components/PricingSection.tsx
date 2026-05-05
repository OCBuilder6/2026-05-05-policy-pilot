export default function PricingSection() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "",
      description: "For individuals and startups exploring AI governance.",
      features: [
        "3 policy generations per month",
        "All industry templates",
        "Core regulatory frameworks",
        "Copy as markdown",
        "Email support",
      ],
      cta: "Get started free",
      highlight: false,
    },
    {
      name: "Pro",
      price: "$49",
      period: "/month",
      description: "For growing companies that need ongoing policy management.",
      features: [
        "Unlimited policy generations",
        "All regulatory frameworks",
        "Policy version history",
        "Word / PDF export",
        "Annual regulatory update alerts",
        "Multi-policy workspace",
        "Priority support",
      ],
      cta: "Start Pro trial",
      highlight: true,
    },
    {
      name: "Enterprise",
      price: "$299",
      period: "/month",
      description: "For organizations with complex compliance needs and multiple teams.",
      features: [
        "Everything in Pro",
        "Custom policy templates",
        "Legal review workflow integration",
        "SSO / SAML",
        "Audit trails & compliance logs",
        "API access for policy automation",
        "Dedicated compliance advisor",
        "SLA & custom contracts",
      ],
      cta: "Contact sales",
      highlight: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-lg text-slate-500 max-w-xl mx-auto">
            Start free. Upgrade when your compliance needs grow.
            No hidden fees, no per-seat surprises.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-8 border ${
                plan.highlight
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-xl shadow-indigo-200"
                  : "bg-white border-slate-200"
              }`}
            >
              <div className="mb-6">
                {plan.highlight && (
                  <div className="inline-block bg-indigo-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full mb-3">
                    Most popular
                  </div>
                )}
                <h3 className={`font-semibold text-lg mb-1 ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                  {plan.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`text-4xl font-bold ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                    {plan.price}
                  </span>
                  {plan.period && (
                    <span className={`text-sm ${plan.highlight ? "text-indigo-200" : "text-slate-500"}`}>
                      {plan.period}
                    </span>
                  )}
                </div>
                <p className={`text-sm ${plan.highlight ? "text-indigo-200" : "text-slate-500"}`}>
                  {plan.description}
                </p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <svg
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${plan.highlight ? "text-indigo-200" : "text-indigo-500"}`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className={`text-sm ${plan.highlight ? "text-indigo-100" : "text-slate-600"}`}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors ${
                  plan.highlight
                    ? "bg-white text-indigo-600 hover:bg-indigo-50"
                    : "bg-indigo-600 text-white hover:bg-indigo-700"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-slate-400 mt-8">
          All plans include a 14-day free trial. No credit card required for Starter.
        </p>
      </div>
    </section>
  );
}
